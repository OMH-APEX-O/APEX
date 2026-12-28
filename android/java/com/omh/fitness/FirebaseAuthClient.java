package com.omh.fitness;

import android.content.Context;
import android.content.pm.PackageManager;
import android.content.pm.Signature;
import android.content.pm.SigningInfo;
import android.os.Build;
import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.net.URLEncoder;
import java.security.MessageDigest;
import org.json.JSONObject;

/* loaded from: classes.dex */
final class FirebaseAuthClient {
    private static final String KEY_REFERRER = "https://omh-apex-fitness.firebaseapp.com/";
    private static final int MAX_RESPONSE_BYTES = 65536;
    private static final String ROOT = "https://identitytoolkit.googleapis.com/v1/accounts:";
    private static Context appContext;

    /* JADX INFO: Access modifiers changed from: package-private */
    public static void configure(Context context) {
        appContext = context == null ? null : context.getApplicationContext();
    }

    private static void addAndroidKeyHeaders(HttpURLConnection httpURLConnection) {
        Signature[] signatureArr;
        SigningInfo signingInfo;
        try {
            Context context = appContext;
            if (context == null) {
                return;
            }
            String packageName = context.getPackageName();
            PackageManager packageManager = appContext.getPackageManager();
            if (Build.VERSION.SDK_INT >= 28) {
                signingInfo = packageManager.getPackageInfo(packageName, 134217728).signingInfo;
                signatureArr = signingInfo == null ? null : signingInfo.getApkContentsSigners();
            } else {
                signatureArr = packageManager.getPackageInfo(packageName, 64).signatures;
            }
            if (signatureArr != null && signatureArr.length != 0) {
                byte[] digest = MessageDigest.getInstance("SHA-1").digest(signatureArr[0].toByteArray());
                StringBuilder sb = new StringBuilder(digest.length * 2);
                for (byte b : digest) {
                    sb.append(String.format("%02X", Byte.valueOf(b)));
                }
                httpURLConnection.setRequestProperty("X-Android-Package", packageName);
                httpURLConnection.setRequestProperty("X-Android-Cert", sb.toString());
            }
        } catch (Throwable unused) {
        }
    }

    FirebaseAuthClient() {
    }

    /* loaded from: classes.dex */
    public static final class Result {
        final String code;
        final String email;
        String idToken = "";
        final String uid;
        final boolean verified;

        Result(String str, String str2, String str3, boolean z) {
            this.code = str;
            this.uid = str2;
            this.email = str3;
            this.verified = z;
        }

        public static Result fail(String str) {
            return new Result(str, "", "", false);
        }
    }

    /* loaded from: classes.dex */
    public static final class Reply {
        final JSONObject body;
        final int status;

        Reply(int i, JSONObject jSONObject) {
            this.status = i;
            this.body = jSONObject;
        }

        boolean ok() {
            int i = this.status;
            return i >= 200 && i < 300;
        }
    }

    /* JADX WARN: Multi-variable type inference failed */
    /* JADX WARN: Type inference failed for: r3v0 */
    /* JADX WARN: Type inference failed for: r3v1 */
    /* JADX WARN: Type inference failed for: r3v2, types: [java.net.HttpURLConnection] */
    private static Reply post(String str, String str2, JSONObject jSONObject, String str3) {
        HttpURLConnection httpURLConnection = null;
        try {
            if (str == null || str.isEmpty() || str2 == null || str2.isEmpty()) {
                return new Reply(-2, null);
            }
            httpURLConnection = (HttpURLConnection) new URL(ROOT + str2 + "?key=" + URLEncoder.encode(str, "UTF-8")).openConnection();
            httpURLConnection.setConnectTimeout(15000);
            httpURLConnection.setReadTimeout(15000);
            httpURLConnection.setRequestMethod("POST");
            httpURLConnection.setDoOutput(true);
            httpURLConnection.setInstanceFollowRedirects(true);
            httpURLConnection.setRequestProperty("Content-Type", "application/json; charset=utf-8");
            httpURLConnection.setRequestProperty("Accept", "application/json");
            if (str3 != null && str3.matches("[A-Za-z-]{2,15}")) {
                httpURLConnection.setRequestProperty("X-Firebase-Locale", str3);
            }
            addAndroidKeyHeaders(httpURLConnection);
            httpURLConnection.setRequestProperty("Referer", KEY_REFERRER);
            if (jSONObject == null) {
                jSONObject = new JSONObject();
            }
            byte[] bytes = jSONObject.toString().getBytes("UTF-8");
            httpURLConnection.setFixedLengthStreamingMode(bytes.length);
            OutputStream outputStream = httpURLConnection.getOutputStream();
            outputStream.write(bytes);
            outputStream.flush();
            outputStream.close();
            int responseCode = httpURLConnection.getResponseCode();
            InputStream errorStream = responseCode >= 400 ? httpURLConnection.getErrorStream() : httpURLConnection.getInputStream();
            ByteArrayOutputStream byteArrayOutputStream = new ByteArrayOutputStream();
            if (errorStream != null) {
                byte[] bArr = new byte[8192];
                while (byteArrayOutputStream.size() <= 65536) {
                    int read = errorStream.read(bArr);
                    if (read <= 0) {
                        break;
                    }
                    byteArrayOutputStream.write(bArr, 0, read);
                }
                errorStream.close();
            }
            String str4 = new String(byteArrayOutputStream.toByteArray(), "UTF-8");
            return new Reply(responseCode, str4.length() == 0 ? new JSONObject() : new JSONObject(str4));
        } catch (IOException unused) {
            return new Reply(-1, null);
        } catch (Exception unused2) {
            return new Reply(-2, null);
        } finally {
            if (httpURLConnection != null) {
                try {
                    httpURLConnection.disconnect();
                } catch (RuntimeException unused3) {
                }
            }
        }
    }

    private static Result failureFor(Reply reply) {
        if (reply.status == -1) {
            return Result.fail("AUTH_NETWORK");
        }
        if (reply.status == -2) {
            return Result.fail("AUTH_BAD_RESPONSE");
        }
        if (reply.status == 429) {
            return Result.fail("TOO_MANY_ATTEMPTS_TRY_LATER");
        }
        if (reply.status >= 500) {
            return Result.fail("AUTH_NETWORK");
        }
        JSONObject optJSONObject = reply.body == null ? null : reply.body.optJSONObject("error");
        if (optJSONObject == null) {
            return Result.fail("AUTH_BAD_RESPONSE");
        }
        String str = optJSONObject.optString("message", "").split("[ :]+", 2)[0];
        return Result.fail(str.matches("[A-Z_]{1,64}") ? str : "AUTH_BAD_RESPONSE");
    }

    public static Result request(String str, String str2, String str3, String str4, String str5) {
        String str6;
        String str7;
        String str8;
        String str9;
        if (str.isEmpty()) {
            return Result.fail("AUTH_UNAVAILABLE");
        }
        boolean equals = "google".equals(str2);
        if (str3.length() <= 320) {
            if (str4.length() <= (equals ? 14000 : 4096)) {
                str2.hashCode();
                str2.hashCode();
                char c = 65535;
                switch (str2.hashCode()) {
                    case -1352294148:
                        if (str2.equals("create")) {
                            c = 0;
                            break;
                        }
                        break;
                    case -1240244679:
                        if (str2.equals("google")) {
                            c = 1;
                            break;
                        }
                        break;
                    case -819951495:
                        if (str2.equals("verify")) {
                            c = 2;
                            break;
                        }
                        break;
                    case 103149417:
                        if (str2.equals("login")) {
                            c = 3;
                            break;
                        }
                        break;
                    case 108404047:
                        if (str2.equals("reset")) {
                            c = 4;
                            break;
                        }
                        break;
                    case 753737704:
                        if (str2.equals("vstatus")) {
                            c = 5;
                            break;
                        }
                        break;
                }
                switch (c) {
                    case 0:
                        str6 = "signUp";
                        break;
                    case 1:
                        str6 = "signInWithIdp";
                        break;
                    case 2:
                    case 3:
                    case 5:
                        str6 = "signInWithPassword";
                        break;
                    case 4:
                        str6 = "sendOobCode";
                        break;
                    default:
                        return Result.fail("AUTH_UNAVAILABLE");
                }
                try {
                    JSONObject jSONObject = new JSONObject();
                    if (!equals) {
                        jSONObject.put("email", str3);
                        if (!"reset".equals(str2)) {
                            jSONObject.put("password", str4).put("returnSecureToken", true);
                        } else {
                            jSONObject.put("requestType", "PASSWORD_RESET");
                        }
                        str9 = "vstatus";
                        str8 = "verify";
                        str7 = "requestType";
                    } else {
                        str7 = "requestType";
                        str8 = "verify";
                        str9 = "vstatus";
                        jSONObject.put("requestUri", KEY_REFERRER).put("postBody", "id_token=" + URLEncoder.encode(str4, "UTF-8") + "&providerId=google.com").put("returnSecureToken", true).put("returnIdpCredential", false);
                    }
                    Reply post = post(str, str6, jSONObject, "reset".equals(str2) ? str5 : null);
                    if (!post.ok()) {
                        return failureFor(post);
                    }
                    if ("reset".equals(str2)) {
                        return new Result("", "", "", false);
                    }
                    if (post.body == null) {
                        return Result.fail("AUTH_BAD_RESPONSE");
                    }
                    String optString = post.body.optString("localId", "");
                    String optString2 = post.body.optString("email", "");
                    if (!optString.isEmpty() && !optString2.isEmpty() && !post.body.optBoolean("needConfirmation") && (equals || str3.equalsIgnoreCase(optString2))) {
                        boolean optBoolean = post.body.optBoolean("emailVerified", equals);
                        String optString3 = post.body.optString("idToken", "");
                        if (str9.equals(str2)) {
                            Result result = new Result("", optString, optString2, optBoolean);
                            result.idToken = optString3;
                            return result;
                        }
                        if (str8.equals(str2)) {
                            String optString4 = post.body.optString("idToken", "");
                            if (optString4.isEmpty()) {
                                return Result.fail("AUTH_BAD_RESPONSE");
                            }
                            JSONObject jSONObject2 = new JSONObject();
                            jSONObject2.put(str7, "VERIFY_EMAIL").put("idToken", optString4);
                            Reply post2 = post(str, "sendOobCode", jSONObject2, null);
                            return post2.ok() ? new Result("", optString, optString2, optBoolean) : failureFor(post2);
                        }
                        Result result2 = new Result("", optString, optString2, optBoolean);
                        result2.idToken = optString3;
                        return result2;
                    }
                    return Result.fail("AUTH_BAD_RESPONSE");
                } catch (Exception unused) {
                    return Result.fail("AUTH_BAD_RESPONSE");
                }
            }
        }
        return Result.fail("AUTH_INVALID_LOGIN");
    }

    /*  JADX ERROR: NullPointerException in pass: RegionMakerVisitor
        java.lang.NullPointerException: Cannot read field "wordsInUse" because "set" is null
        	at java.base/java.util.BitSet.or(BitSet.java:943)
        	at jadx.core.utils.BlockUtils.getPathCross(BlockUtils.java:759)
        	at jadx.core.utils.BlockUtils.getPathCross(BlockUtils.java:838)
        	at jadx.core.dex.visitors.regions.IfMakerHelper.restructureIf(IfMakerHelper.java:91)
        	at jadx.core.dex.visitors.regions.RegionMaker.processIf(RegionMaker.java:711)
        	at jadx.core.dex.visitors.regions.RegionMaker.traverse(RegionMaker.java:152)
        	at jadx.core.dex.visitors.regions.RegionMaker.makeRegion(RegionMaker.java:91)
        	at jadx.core.dex.visitors.regions.RegionMaker.processIf(RegionMaker.java:740)
        	at jadx.core.dex.visitors.regions.RegionMaker.traverse(RegionMaker.java:152)
        	at jadx.core.dex.visitors.regions.RegionMaker.makeRegion(RegionMaker.java:91)
        	at jadx.core.dex.visitors.regions.RegionMakerVisitor.visit(RegionMakerVisitor.java:52)
        */
    static boolean lookupVerified(java.lang.String r3, java.lang.String r4) {
        /*
            r0 = 0
            if (r3 == 0) goto L4e
            boolean r1 = r3.isEmpty()
            if (r1 != 0) goto L4e
            if (r4 == 0) goto L4e
            boolean r1 = r4.isEmpty()
            if (r1 == 0) goto L12
            goto L4e
        L12:
            org.json.JSONObject r1 = new org.json.JSONObject     // Catch: java.lang.Exception -> L4e
            r1.<init>()     // Catch: java.lang.Exception -> L4e
            java.lang.String r2 = "idToken"
            r1.put(r2, r4)     // Catch: java.lang.Exception -> L4e
            java.lang.String r4 = "lookup"
            r2 = 0
            com.omh.fitness.FirebaseAuthClient$Reply r3 = post(r3, r4, r1, r2)     // Catch: java.lang.Exception -> L4e
            boolean r4 = r3.ok()     // Catch: java.lang.Exception -> L4e
            if (r4 == 0) goto L4e
            org.json.JSONObject r4 = r3.body     // Catch: java.lang.Exception -> L4e
            if (r4 != 0) goto L2e
            goto L4e
        L2e:
            org.json.JSONObject r3 = r3.body     // Catch: java.lang.Exception -> L4e
            java.lang.String r4 = "users"
            org.json.JSONArray r3 = r3.optJSONArray(r4)     // Catch: java.lang.Exception -> L4e
            if (r3 == 0) goto L4e
            int r4 = r3.length()     // Catch: java.lang.Exception -> L4e
            if (r4 != 0) goto L3f
            goto L4e
        L3f:
            org.json.JSONObject r3 = r3.optJSONObject(r0)     // Catch: java.lang.Exception -> L4e
            if (r3 == 0) goto L4e
            java.lang.String r4 = "emailVerified"
            boolean r3 = r3.optBoolean(r4, r0)     // Catch: java.lang.Exception -> L4e
            if (r3 == 0) goto L4e
            r0 = 1
        L4e:
            return r0
        */
        throw new UnsupportedOperationException("Method not decompiled: com.omh.fitness.FirebaseAuthClient.lookupVerified(java.lang.String, java.lang.String):boolean");
    }

    public static Result resendVerify(String str, String str2) {
        if (str.isEmpty()) {
            return Result.fail("AUTH_UNAVAILABLE");
        }
        if (str2 == null || str2.isEmpty()) {
            return Result.fail("NO_SESSION");
        }
        try {
            JSONObject jSONObject = new JSONObject();
            jSONObject.put("requestType", "VERIFY_EMAIL").put("idToken", str2);
            Reply post = post(str, "sendOobCode", jSONObject, null);
            return post.ok() ? new Result("", "", "", false) : failureFor(post);
        } catch (Exception unused) {
            return Result.fail("AUTH_BAD_RESPONSE");
        }
    }

    public static Result updatePassword(String str, String str2, String str3, String str4) {
        if (str.isEmpty()) {
            return Result.fail("AUTH_UNAVAILABLE");
        }
        if (str2.length() > 320 || str3.length() > 4096 || str4.length() > 4096) {
            return Result.fail("AUTH_INVALID_LOGIN");
        }
        if (str4.length() < 6) {
            return Result.fail("WEAK_PASSWORD");
        }
        try {
            JSONObject jSONObject = new JSONObject();
            jSONObject.put("email", str2).put("password", str3).put("returnSecureToken", true);
            Reply post = post(str, "signInWithPassword", jSONObject, null);
            if (!post.ok()) {
                return failureFor(post);
            }
            if (post.body != null) {
                String optString = post.body.optString("idToken", "");
                String optString2 = post.body.optString("localId", "");
                if (optString.isEmpty()) {
                    return Result.fail("AUTH_BAD_RESPONSE");
                }
                JSONObject jSONObject2 = new JSONObject();
                jSONObject2.put("idToken", optString).put("password", str4).put("returnSecureToken", true);
                Reply post2 = post(str, "update", jSONObject2, null);
                return post2.ok() ? new Result("", optString2, str2, true) : failureFor(post2);
            }
            return Result.fail("AUTH_BAD_RESPONSE");
        } catch (Exception unused) {
            return Result.fail("AUTH_BAD_RESPONSE");
        }
    }

    public static Result deleteAccount(String str, String str2) {
        if (str.isEmpty()) {
            return Result.fail("AUTH_UNAVAILABLE");
        }
        if (str2 == null || str2.isEmpty()) {
            return Result.fail("AUTH_BAD_RESPONSE");
        }
        try {
            JSONObject jSONObject = new JSONObject();
            jSONObject.put("idToken", str2);
            Reply post = post(str, "delete", jSONObject, null);
            return !post.ok() ? failureFor(post) : new Result("", "", "", false);
        } catch (Exception unused) {
            return Result.fail("AUTH_BAD_RESPONSE");
        }
    }
}
