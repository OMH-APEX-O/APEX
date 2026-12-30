package com.omh.fitness;

import android.app.job.JobInfo;
import android.app.job.JobParameters;
import android.app.job.JobScheduler;
import android.app.job.JobService;
import android.content.ComponentName;
import android.content.Context;
import android.content.SharedPreferences;
import android.content.pm.PackageInfo;
import android.os.Build;
import java.io.ByteArrayOutputStream;
import java.io.InputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.util.Iterator;
import java.util.List;
import org.json.JSONObject;

/* loaded from: classes.dex */
public class UpdateCheckJob extends JobService {
    static final String API = "https://api.github.com/repos/OMH-APEX-O/APEX/releases/latest";
    static final int JOB_ID = 4711;
    static final String KEY_ACTION = "notif.action";
    static final String KEY_BODY = "notif.body";
    static final String KEY_TITLE = "notif.title";
    static final long PERIOD_MS = 86400000;

    @Override // android.app.job.JobService
    public boolean onStopJob(JobParameters jobParameters) {
        return true;
    }

    /* JADX INFO: Access modifiers changed from: package-private */
    public static void schedule(Context context) {
        try {
            JobScheduler jobScheduler = (JobScheduler) context.getSystemService("jobscheduler");
            if (jobScheduler == null || pending(jobScheduler)) {
                return;
            }
            jobScheduler.schedule(new JobInfo.Builder(JOB_ID, new ComponentName(context, (Class<?>) UpdateCheckJob.class)).setRequiredNetworkType(1).setPeriodic(PERIOD_MS).setPersisted(true).build());
        } catch (Throwable unused) {
        }
    }

    private static boolean pending(JobScheduler jobScheduler) {
        JobInfo pendingJob;
        if (Build.VERSION.SDK_INT >= 24) {
            pendingJob = jobScheduler.getPendingJob(JOB_ID);
            return pendingJob != null;
        }
        List<JobInfo> allPendingJobs = jobScheduler.getAllPendingJobs();
        if (allPendingJobs != null) {
            Iterator<JobInfo> it = allPendingJobs.iterator();
            while (it.hasNext()) {
                if (it.next().getId() == JOB_ID) {
                    return true;
                }
            }
        }
        return false;
    }

    @Override // android.app.job.JobService
    public boolean onStartJob(final JobParameters jobParameters) {
        Thread thread = new Thread(new Runnable() { // from class: com.omh.fitness.UpdateCheckJob.1
            @Override // java.lang.Runnable
            public void run() {
                boolean z;
                try {
                    z = UpdateCheckJob.checkAndNotify(UpdateCheckJob.this);
                } catch (Throwable unused) {
                    z = false;
                }
                try {
                    UpdateCheckJob.this.jobFinished(jobParameters, z);
                } catch (Throwable unused2) {
                }
            }
        });
        thread.setDaemon(true);
        thread.start();
        return true;
    }

    /* JADX WARN: Code restructure failed: missing block: B:68:0x00f5, code lost:
    
        r3.disconnect();
     */
    /*
        Code decompiled incorrectly, please refer to instructions dump.
        To view partially-correct add '--show-bad-code' argument
    */
    /* one release check: read the latest release, compare it with the installed
       build and post the drawer notice when it is newer */
    static boolean checkAndNotify(Context context) {
        HttpURLConnection conn = null;
        try {
            SharedPreferences prefs = context.getSharedPreferences(MainActivity.PREFS, 0);
            String title = prefs.getString("notif.title", "");
            String body = prefs.getString("notif.body", "");
            String action = prefs.getString("notif.action", "");
            conn = (HttpURLConnection) new URL(API).openConnection();
            conn.setConnectTimeout(7000);
            conn.setReadTimeout(7000);
            conn.setInstanceFollowRedirects(true);
            conn.setRequestProperty("Accept", "application/vnd.github+json");
            conn.setRequestProperty("User-Agent", "APEX-Android");
            int code = conn.getResponseCode();
            if (code < 200 || code >= 300) {
                return false;
            }
            InputStream in = conn.getInputStream();
            ByteArrayOutputStream buf = new ByteArrayOutputStream();
            byte[] chunk = new byte[8192];
            while (true) {
                int n = in.read(chunk);
                if (n <= 0) {
                    break;
                }
                buf.write(chunk, 0, n);
                if (buf.size() > 262144) {
                    break;
                }
            }
            in.close();
            JSONObject json = new JSONObject(new String(buf.toByteArray(), "UTF-8"));
            String tag = json.optString("tag_name", "");
            if (tag == null || tag.length() == 0 || !newer(tag, installedVersion(context))) {
                return false;
            }
            String version = (tag.startsWith("v") || tag.startsWith("V")) ? tag.substring(1) : tag;
            if (title == null || title.length() == 0) {
                title = "التحديث جاهز";
            }
            if (body == null || body.length() == 0) {
                body = "نزّل التحديث الجديد وافتح التطبيق تشوف اللي اتغير.";
            }
            if (action == null || action.length() == 0) {
                action = "افتح التطبيق";
            }
            MainActivity.postUpdateNotification(context, version, title, body, action);
            return false;
        } catch (Throwable unused) {
            return false;
        } finally {
            if (conn != null) {
                try {
                    conn.disconnect();
                } catch (RuntimeException ignored) {
                }
            }
        }
    }

    static void cancel(Context context) {
        try {
            JobScheduler jobScheduler = (JobScheduler) context.getSystemService("jobscheduler");
            if (jobScheduler != null) {
                jobScheduler.cancel(JOB_ID);
            }
        } catch (Throwable unused) {
        }
    }

    static String installedVersion(Context context) {
        try {
            PackageInfo packageInfo = context.getPackageManager().getPackageInfo(context.getPackageName(), 0);
            return packageInfo.versionName == null ? "" : packageInfo.versionName;
        } catch (Throwable unused) {
            return "";
        }
    }

    static int[] parse(String str) {
        String trim = str == null ? "" : str.trim();
        if (trim.startsWith("v") || trim.startsWith("V")) {
            trim = trim.substring(1);
        }
        int indexOf = trim.indexOf(45);
        if (indexOf > 0) {
            trim = trim.substring(0, indexOf);
        }
        String[] split = trim.split("\\.");
        int[] iArr = new int[3];
        int i = 0;
        while (i < 3) {
            try {
                iArr[i] = i < split.length ? Integer.parseInt(split[i].trim()) : 0;
            } catch (NumberFormatException unused) {
                iArr[i] = 0;
            }
            i++;
        }
        return iArr;
    }

    static boolean newer(String str, String str2) {
        int[] parse = parse(str);
        int[] parse2 = parse(str2);
        for (int i = 0; i < 3; i++) {
            int i2 = parse[i];
            int i3 = parse2[i];
            if (i2 != i3) {
                return i2 > i3;
            }
        }
        return false;
    }
}
