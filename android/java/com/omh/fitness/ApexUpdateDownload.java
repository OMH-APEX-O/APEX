package com.omh.fitness;

import android.content.Context;
import android.content.pm.PackageInfo;
import android.content.pm.PackageManager;
import android.content.pm.Signature;
import android.content.pm.SigningInfo;
import android.os.Build;
import java.io.File;
import java.util.Arrays;

/* loaded from: classes.dex */
final class ApexUpdateDownload {
    private static final int MAX_BYTES = 67108864;
    private static final long MAX_TIME_MS = 90000;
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
    public static java.io.File prepare(android.content.Context r23, java.lang.String r24, com.omh.fitness.ApexUpdateDownload.Progress r25) throws java.lang.Exception {
        /*
            Method dump skipped, instructions count: 360
            To view this dump add '--comments-level debug' option
        */
        throw new UnsupportedOperationException("Method not decompiled: com.omh.fitness.ApexUpdateDownload.prepare(android.content.Context, java.lang.String, com.omh.fitness.ApexUpdateDownload$Progress):java.io.File");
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
