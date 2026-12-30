package com.omh.fitness;

import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;

/* The «مسح» button on the weekly reminder. */
public final class ReminderClearReceiver extends BroadcastReceiver {
    @Override // android.content.BroadcastReceiver
    public void onReceive(Context context, Intent intent) {
        try {
            MainActivity.clearReminder(context);
        } catch (Throwable unused) {
        }
    }
}
