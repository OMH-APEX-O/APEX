package com.omh.fitness;

import android.app.AlarmManager;
import android.app.PendingIntent;
import android.content.Context;
import android.content.Intent;
import android.os.Build;
import java.util.Calendar;

/* The release check runs twice a day, 09:00 and 21:00 on the phone's own clock,
   so a release published during the day is announced the same evening. */
public final class UpdateAlarm {

    static final String ACTION = "com.omh.fitness.UPDATE_CHECK";
    private static final int REQUEST = 4721;

    static PendingIntent pending(Context context) {
        Intent intent = new Intent(context, (Class<?>) UpdateAlarmReceiver.class);
        intent.setAction(ACTION);
        return PendingIntent.getBroadcast(context, REQUEST, intent, Build.VERSION.SDK_INT >= 23 ? 201326592 : 134217728);
    }

    static void schedule(Context context) {
        try {
            AlarmManager alarmManager = (AlarmManager) context.getSystemService("alarm");
            if (alarmManager == null) {
                return;
            }
            PendingIntent pendingIntent = pending(context);
            alarmManager.cancel(pendingIntent);
            long at = next();
            if (Build.VERSION.SDK_INT >= 23) {
                alarmManager.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, at, pendingIntent);
            } else {
                alarmManager.set(AlarmManager.RTC_WAKEUP, at, pendingIntent);
            }
        } catch (Throwable unused) {
        }
    }

    /* the next 09:00 or 21:00 in local time */
    static long next() {
        long now = System.currentTimeMillis();
        Calendar morning = Calendar.getInstance();
        morning.set(Calendar.HOUR_OF_DAY, 9);
        morning.set(Calendar.MINUTE, 0);
        morning.set(Calendar.SECOND, 0);
        morning.set(Calendar.MILLISECOND, 0);
        Calendar evening = (Calendar) morning.clone();
        evening.set(Calendar.HOUR_OF_DAY, 21);
        if (now < morning.getTimeInMillis()) {
            return morning.getTimeInMillis();
        }
        if (now < evening.getTimeInMillis()) {
            return evening.getTimeInMillis();
        }
        morning.add(Calendar.DAY_OF_YEAR, 1);
        return morning.getTimeInMillis();
    }
}
