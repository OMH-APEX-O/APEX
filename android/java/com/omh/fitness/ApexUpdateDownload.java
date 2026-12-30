package com.omh.fitness;

import android.content.Context;
import android.content.pm.PackageInfo;
import android.content.pm.PackageManager;
import android.content.pm.Signature;
import android.content.pm.SigningInfo;
import android.os.Build;
import java.io.File;
import java.io.FileOutputStream;
import java.io.InputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.util.Arrays;

/* loaded from: classes.dex */
final class ApexUpdateDownload {
    private static final int MAX_BYTES = 67108864;
    private static final long MAX_TIME_MS = 300000;
    private static final String PART = "APEX-incoming.apk";
    private static final String PENDING = "APEX-update.apk";
    private static final long RETAIN_MS = 86400000;
    private static final String UPDATE_DIR = "apex-updates";

    /* loaded from: classes.dex */
    interface Progress {
        void report(int i);
    }

    ApexUpdateDownload() {
    }

    public static boolean isAssetUrl(String str) {
        return str != null && str.matches("(?i)https://github[.]com/OMH-APEX-O/APEX/releases/download/[A-Za-z0-9._-]+/[A-Za-z0-9._-]+[.]apk");
    }

    /* JADX WARN: Multi-variable type inference failed */
    /* JADX WARN: Not initialized variable reg: 18, insn: 0x0153: MOVE (r5 I:??[OBJECT, ARRAY]) = (r18 I:??[OBJECT, ARRAY]), block:B:102:0x0152 */
    /* JADX WARN: Removed duplicated region for block: B:79:0x015e A[EXC_TOP_SPLITTER, SYNTHETIC] */
    /* JADX WARN: Removed duplicated region for block: B:85:? A[SYNTHETIC] */
    /* JADX WARN: Removed duplicated region for block: B:86:0x0157 A[EXC_TOP_SPLITTER, SYNTHETIC] */
    /*
        Code decompiled incorrectly, please refer to instructions dump.
        To view partially-correct add '--show-bad-code' argument
    */
    public static File prepare(Context context, String str, Progress progress) throws Exception {
        File dir = dir(context);
        if (!dir.isDirectory() && !dir.mkdirs()) {
            throw new Exception("no update dir");
        }
        File part = new File(dir, PART);
        File pending = new File(dir, PENDING);
        delete(part);
        HttpURLConnection conn = null;
        boolean done = false;
        try {
            URL url = new URL(str);
            if (!"https".equalsIgnoreCase(url.getProtocol())) {
                throw new Exception("https only");
            }
            conn = (HttpURLConnection) url.openConnection();
            conn.setConnectTimeout(15000);
            conn.setReadTimeout(20000);
            conn.setInstanceFollowRedirects(true);
            conn.setRequestProperty("Accept", "application/vnd.github+json");
            conn.setRequestProperty("User-Agent", "APEX-Android");
            int code = conn.getResponseCode();
            if (code < 200 || code >= 300) {
                throw new Exception("http " + code);
            }
            long total = conn.getContentLength();
            if (total > MAX_BYTES) {
                throw new Exception("too big");
            }
            long started = System.currentTimeMillis();
            InputStream in = conn.getInputStream();
            FileOutputStream out = new FileOutputStream(part);
            byte[] buf = new byte[16384];
            long got = 0;
            int lastPct = -1;
            while (true) {
                int n = in.read(buf);
                if (n <= 0) {
                    break;
                }
                out.write(buf, 0, n);
                got += n;
                if (got > MAX_BYTES) {
                    throw new Exception("too big");
                }
                if (System.currentTimeMillis() - started > MAX_TIME_MS) {
                    throw new Exception("too slow");
                }
                if (total > 0 && progress != null) {
                    int pct = (int) Math.min(100L, (got * 100L) / total);
                    if (pct != lastPct) {
                        lastPct = pct;
                        progress.report(pct);
                    }
                }
            }
            out.flush();
            out.close();
            in.close();
            if (total > 0 && got != total) {
                throw new Exception("short read");
            }
            delete(pending);
            if (!part.renameTo(pending)) {
                throw new Exception("cannot move");
            }
            done = true;
            if (!isNewerSignedBuild(context, pending)) {
                delete(pending);
                throw new Exception("not a newer signed build");
            }
            return pending;
        } finally {
            if (conn != null) {
                try {
                    conn.disconnect();
                } catch (RuntimeException ignored) {
                }
            }
            if (!done) {
                delete(part);
            }
        }
    }

    private static boolean isNewerSignedBuild(Context context, File file) throws Exception {
        Signature[] signatureArr;
        SigningInfo signingInfo;
        SigningInfo signingInfo2;
        SigningInfo signingInfo3;
        SigningInfo signingInfo4;
        PackageManager packageManager = context.getPackageManager();
        int i = Build.VERSION.SDK_INT >= 28 ? 134217728 : 64;
        PackageInfo packageInfo = packageManager.getPackageInfo(context.getPackageName(), i);
        PackageInfo packageArchiveInfo = packageManager.getPackageArchiveInfo(file.getAbsolutePath(), i);
        if (packageArchiveInfo == null || !context.getPackageName().equals(packageArchiveInfo.packageName)) {
            return false;
        }
        if ((Build.VERSION.SDK_INT >= 28 ? packageArchiveInfo.getLongVersionCode() : packageArchiveInfo.versionCode) <= (Build.VERSION.SDK_INT >= 28 ? packageInfo.getLongVersionCode() : packageInfo.versionCode)) {
            return false;
        }
        Signature[] signatureArr2 = null;
        if (Build.VERSION.SDK_INT >= 28) {
            signingInfo3 = packageInfo.signingInfo;
            if (signingInfo3 == null) {
                signatureArr = null;
            } else {
                signingInfo4 = packageInfo.signingInfo;
                signatureArr = signingInfo4.getApkContentsSigners();
            }
        } else {
            signatureArr = packageInfo.signatures;
        }
        if (Build.VERSION.SDK_INT >= 28) {
            signingInfo = packageArchiveInfo.signingInfo;
            if (signingInfo != null) {
                signingInfo2 = packageArchiveInfo.signingInfo;
                signatureArr2 = signingInfo2.getApkContentsSigners();
            }
        } else {
            signatureArr2 = packageArchiveInfo.signatures;
        }
        return signatureArr != null && signatureArr.length == 1 && Arrays.equals(signatureArr, signatureArr2);
    }

    private static File dir(Context context) {
        return new File(context.getCacheDir(), UPDATE_DIR);
    }

    private static void delete(File file) {
        if (file.isFile()) {
            file.delete();
        }
    }

    public static void removeInstalled(Context context) {
        delete(new File(dir(context), PENDING));
        removeLegacy(context);
    }

    private static void removeLegacy(Context context) {
        delete(new File(new File(context.getCacheDir(), "updates"), PENDING));
    }

    public static void cleanStale(Context context) {
        delete(new File(dir(context), PART));
        removeLegacy(context);
        File file = new File(dir(context), PENDING);
        if (file.isFile()) {
            if (alreadyInstalled(context, file)) {
                delete(file);
            } else if (System.currentTimeMillis() - file.lastModified() > RETAIN_MS) {
                delete(file);
            }
        }
    }

    private static boolean alreadyInstalled(Context context, File file) {
        try {
            PackageInfo packageArchiveInfo = context.getPackageManager().getPackageArchiveInfo(file.getAbsolutePath(), 0);
            if (packageArchiveInfo != null && context.getPackageName().equals(packageArchiveInfo.packageName)) {
                PackageInfo packageInfo = context.getPackageManager().getPackageInfo(context.getPackageName(), 0);
                return (Build.VERSION.SDK_INT >= 28 ? packageInfo.getLongVersionCode() : (long) packageInfo.versionCode) >= (Build.VERSION.SDK_INT >= 28 ? packageArchiveInfo.getLongVersionCode() : (long) packageArchiveInfo.versionCode);
            }
            return false;
        } catch (Exception unused) {
            return false;
        }
    }
}
