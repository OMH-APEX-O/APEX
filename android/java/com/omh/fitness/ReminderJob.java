package com.omh.fitness;

import android.app.job.JobInfo;
import android.app.job.JobService;
import android.app.job.JobParameters;
import android.app.job.JobScheduler;
import android.content.ComponentName;
import android.content.Context;
import android.content.SharedPreferences;
import android.os.Build;
import java.util.Calendar;
import java.util.Iterator;
import java.util.List;

/* The weekly measurement reminder. One notification a week, drawn by the shell
   so it shows even when the app has not been opened. */
public class ReminderJob extends JobService {

    static final int JOB_ID = 4712;
    /* one week */
    static final long PERIOD_MS = 604800000L;

    @Override // android.app.job.JobService
    public boolean onStopJob(JobParameters jobParameters) {
        return true;
    }

    /* JADX INFO: Access modifiers changed from: package-private */
    public static void schedule(Context context) {
        schedule(context, false);
    }

    /* force re-arms the job, which is what a newly picked day and time need */
    static void schedule(Context context, boolean z) {
        try {
            JobScheduler jobScheduler = (JobScheduler) context.getSystemService("jobscheduler");
            if (jobScheduler == null) {
                return;
            }
            if (!z && pending(jobScheduler)) {
                return;
            }
            if (z) {
                jobScheduler.cancel(JOB_ID);
            }
            JobInfo.Builder builder = new JobInfo.Builder(JOB_ID, new ComponentName(context, (Class<?>) ReminderJob.class)).setPersisted(true);
            long delayToChosen = delayToChosen(context);
            if (delayToChosen > 0) {
                builder.setMinimumLatency(delayToChosen);
            } else {
                builder.setPeriodic(PERIOD_MS);
            }
            jobScheduler.schedule(builder.build());
        } catch (Throwable unused) {
        }
    }

    /* milliseconds from now to the next time the chosen weekday and clock time
       come round; -1 when nothing has been picked, which keeps the plain
       once-a-week job every install had before the picker existed */
    static long delayToChosen(Context context) {
        try {
            SharedPreferences sharedPreferences = context.getSharedPreferences(MainActivity.PREFS, 0);
            int i = sharedPreferences.getInt(MainActivity.REM_DAY, -1);
            int i2 = sharedPreferences.getInt(MainActivity.REM_HOUR, -1);
            int i3 = sharedPreferences.getInt(MainActivity.REM_MINUTE, -1);
            if (i < 0 || i2 < 0 || i3 < 0) {
                return -1L;
            }
            Calendar calendar = Calendar.getInstance();
            long timeInMillis = calendar.getTimeInMillis();
            calendar.set(11, i2);
            calendar.set(12, i3);
            calendar.set(13, 0);
            calendar.set(14, 0);
            /* Calendar counts Sunday as 1, the picker as 0 */
            int i4 = i + 1;
            for (int i5 = 0; i5 < 8; i5++) {
                if (calendar.get(7) == i4 && calendar.getTimeInMillis() > timeInMillis + 60000) {
                    return calendar.getTimeInMillis() - timeInMillis;
                }
                calendar.add(5, 1);
            }
            return -1L;
        } catch (Throwable unused) {
            return -1L;
        }
    }

    private static boolean pending(JobScheduler jobScheduler) {
        if (Build.VERSION.SDK_INT >= 24) {
            return jobScheduler.getPendingJob(JOB_ID) != null;
        }
        List<JobInfo> allPendingJobs = jobScheduler.getAllPendingJobs();
        if (allPendingJobs == null) {
            return false;
        }
        Iterator<JobInfo> it = allPendingJobs.iterator();
        while (it.hasNext()) {
            if (it.next().getId() == JOB_ID) {
                return true;
            }
        }
        return false;
    }

    @Override // android.app.job.JobService
    public boolean onStartJob(JobParameters jobParameters) {
        try {
            MainActivity.postReminderNotification(this);
        } catch (Throwable unused) {
        }
        /* a job armed for a chosen slot is a one-shot: arm the next week now */
        try {
            if (delayToChosen(this) > 0) {
                schedule(this, true);
            }
        } catch (Throwable unused) {
        }
        jobFinished(jobParameters, false);
        return false;
    }
}
