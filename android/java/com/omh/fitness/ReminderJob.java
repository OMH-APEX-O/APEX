package com.omh.fitness;

import android.app.job.JobInfo;
import android.app.job.JobService;
import android.app.job.JobParameters;
import android.app.job.JobScheduler;
import android.content.ComponentName;
import android.content.Context;
import android.os.Build;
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
        try {
            JobScheduler jobScheduler = (JobScheduler) context.getSystemService("jobscheduler");
            if (jobScheduler == null || pending(jobScheduler)) {
                return;
            }
            jobScheduler.schedule(new JobInfo.Builder(JOB_ID, new ComponentName(context, (Class<?>) ReminderJob.class)).setPeriodic(PERIOD_MS).setPersisted(true).build());
        } catch (Throwable unused) {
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
        jobFinished(jobParameters, false);
        return false;
    }
}
