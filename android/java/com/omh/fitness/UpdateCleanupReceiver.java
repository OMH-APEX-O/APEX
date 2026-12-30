package com.omh.fitness;

import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;

/* loaded from: classes.dex */
public final class UpdateCleanupReceiver extends BroadcastReceiver {
    @Override // android.content.BroadcastReceiver
    public void onReceive(Context context, Intent intent) {
        String action = intent == null ? null : intent.getAction();
        if ("android.intent.action.BOOT_COMPLETED".equals(action)) {
            /* the alarm does not survive a restart, so arm it again here */
            try {
                UpdateAlarm.schedule(context);
            } catch (Throwable unused) {
            }
            return;
        }
        if (!"android.intent.action.MY_PACKAGE_REPLACED".equals(action)) {
            return;
        }
        ApexUpdateDownload.removeInstalled(context);
        MainActivity.postUpdateReady(context);
        try {
            UpdateAlarm.schedule(context);
        } catch (Throwable unused2) {
        }
    }
}
