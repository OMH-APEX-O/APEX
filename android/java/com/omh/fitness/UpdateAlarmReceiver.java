package com.omh.fitness;

import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;

/* Fires at 09:00 and 21:00: check the release, then arm the next one. */
public final class UpdateAlarmReceiver extends BroadcastReceiver {
    @Override // android.content.BroadcastReceiver
    public void onReceive(Context context, Intent intent) {
        final PendingResult pendingResult = goAsync();
        final Context app = context.getApplicationContext();
        Thread thread = new Thread(new Runnable() {
            @Override // java.lang.Runnable
            public void run() {
                try {
                    UpdateCheckJob.checkAndNotify(app);
                } catch (Throwable unused) {
                }
                try {
                    UpdateAlarm.schedule(app);
                } catch (Throwable unused2) {
                }
                try {
                    pendingResult.finish();
                } catch (Throwable unused3) {
                }
            }
        });
        thread.setDaemon(true);
        thread.start();
    }
}
