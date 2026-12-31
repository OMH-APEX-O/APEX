package com.omh.fitness;

import android.app.Activity;
import android.app.AlertDialog;
import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.content.ActivityNotFoundException;
import android.content.Context;
import android.content.DialogInterface;
import android.content.Intent;
import android.content.SharedPreferences;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.os.CancellationSignal;
import android.os.Handler;
import android.os.Looper;
import android.util.Log;
import android.view.View;
import android.webkit.JavascriptInterface;
import android.webkit.RenderProcessGoneDetail;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.FrameLayout;
import android.widget.RemoteViews;
import android.widget.Toast;
import androidx.core.net.MailTo;
import androidx.core.os.EnvironmentCompat;
import androidx.core.view.ViewCompat;
import androidx.credentials.ClearCredentialStateRequest;
import androidx.credentials.Credential;
import androidx.credentials.CredentialManager;
import androidx.credentials.CredentialManagerCallback;
import androidx.credentials.CustomCredential;
import androidx.credentials.GetCredentialRequest;
import androidx.credentials.GetCredentialResponse;
import androidx.credentials.exceptions.ClearCredentialException;
import androidx.credentials.exceptions.GetCredentialCancellationException;
import androidx.credentials.exceptions.GetCredentialException;
import androidx.credentials.exceptions.NoCredentialException;
import com.google.android.gms.auth.api.proxy.AuthApiStatusCodes;
import com.google.android.gms.auth.api.signin.GoogleSignIn;
import com.google.android.gms.auth.api.signin.GoogleSignInAccount;
import com.google.android.gms.auth.api.signin.GoogleSignInOptions;
import com.google.android.gms.common.GoogleApiAvailability;
import com.google.android.gms.common.api.ApiException;
import com.google.android.libraries.identity.googleid.GetSignInWithGoogleOption;
import com.google.android.libraries.identity.googleid.GoogleIdTokenCredential;
import com.omh.fitness.ApexUpdateDownload;
import com.omh.fitness.FirebaseAuthClient;
import java.io.ByteArrayOutputStream;
import java.io.InputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.io.PrintWriter;
import java.io.StringWriter;
import java.lang.Thread;
import java.net.URLDecoder;
import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.text.SimpleDateFormat;
import java.util.Date;
import java.util.Locale;
import java.util.concurrent.Executor;
import java.util.concurrent.atomic.AtomicBoolean;
import org.json.JSONObject;

/* loaded from: classes.dex */
public class MainActivity extends Activity {
    private static final String ASKED = "notif.asked";
    private static final String CHANNEL = "apex-update";
    private static final String CRASH_KEY = "diag.crash";
    private static final String CUSTOM_CHANNEL = "apex-update-sound";
    private static final boolean CUSTOM_NOTIFICATION_SOUND = false;
    private static final AtomicBoolean DOWNLOADING = new AtomicBoolean(CUSTOM_NOTIFICATION_SOUND);
    private static final int FILE_CHOOSER_RESULT = 4101;
    private static final int GOOGLE_LEGACY_RESULT = 7830;
    private static final String LAUNCH_KEY = "launch.log";
    private static final String NOTE_KEY = "diag.note";
    /* the build that wrote the note, so a report from another version can be
       dropped instead of shown against this one */
    private static final String NOTE_VERSION = "diag.noteVersion";
    private static final int NOTIF_ID = 4101;
    private static final String REMINDER_CHANNEL = "apex-reminder";
    private static final int REMINDER_NOTIF_ID = 4102;
    static final String REM_GENDER = "rem.gender";
    static final String REM_TITLE = "rem.title";
    static final String REM_BODY = "rem.body";
    static final String REM_OPEN = "rem.open";
    static final String REM_CLEAR = "rem.clear";
    static final String REM_DAY = "rem.day";
    static final String REM_HOUR = "rem.hour";
    static final String REM_MINUTE = "rem.minute";
    private static final String POSTED_KEY = "notif.posted";
    static final String PREFS = "apex";
    private static boolean RENDERER_DIED = false;
    private static final String REPORT_EMAIL = "omh.apex@gmail.com";
    private static final String SAFE_GROUND = "#safeground";
    private static final String START_URL = "file:///android_asset/www/index.html";
    private View curtain;
    private ValueCallback<Uri[]> filePathCallback;
    private String firebaseIdToken;
    private String googleIdToken;
    private String googlePendingId;
    private CancellationSignal googleRequest;
    private String googleStage;
    private Runnable googleTimeout;
    private FrameLayout stage;
    private WebView web;
    private final Handler mainHandler = new Handler(Looper.getMainLooper());
    private final Executor ui = new Executor() { // from class: com.omh.fitness.MainActivity.1
        @Override // java.util.concurrent.Executor
        public void execute(Runnable runnable) {
            MainActivity.this.runOnUiThread(runnable);
        }
    };
    private final Runnable curtainOff = new Runnable() { // from class: com.omh.fitness.MainActivity.2
        @Override // java.lang.Runnable
        public void run() {
            MainActivity.this.dropCurtain();
        }
    };
    private String googleLegacyFrom = "";

    private String versionName() {
        try {
            String name = getPackageManager().getPackageInfo(getPackageName(), 0).versionName;
            return name == null ? "" : name;
        } catch (Throwable ignored) {
            return "";
        }
    }

    private void markLaunch(String str) {
        try {
            String str2 = str + " " + new SimpleDateFormat("HH:mm:ss", Locale.US).format(new Date());
            SharedPreferences sharedPreferences = getSharedPreferences(PREFS, 0);
            String string = sharedPreferences.getString(LAUNCH_KEY, "");
            StringBuilder sb = new StringBuilder(str2);
            int i = 0;
            for (String str3 : string.split("\n")) {
                if (!str3.isEmpty() && i < 3) {
                    sb.append('\n');
                    sb.append(str3);
                    i++;
                }
            }
            sharedPreferences.edit().putString(LAUNCH_KEY, sb.toString()).apply();
        } catch (RuntimeException unused) {
        }
    }

    public String launchLog() {
        try {
            return getSharedPreferences(PREFS, 0).getString(LAUNCH_KEY, "");
        } catch (RuntimeException unused) {
            return "";
        }
    }

    private void installCrashCatcher() {
        final Thread.UncaughtExceptionHandler defaultUncaughtExceptionHandler = Thread.getDefaultUncaughtExceptionHandler();
        Thread.setDefaultUncaughtExceptionHandler(new Thread.UncaughtExceptionHandler() { // from class: com.omh.fitness.MainActivity.3
            @Override // java.lang.Thread.UncaughtExceptionHandler
            public void uncaughtException(Thread thread, Throwable th) {
                try {
                    StringWriter stringWriter = new StringWriter();
                    th.printStackTrace(new PrintWriter(stringWriter));
                    String stringWriter2 = stringWriter.toString();
                    if (stringWriter2.length() > 6000) {
                        stringWriter2 = stringWriter2.substring(0, 6000);
                    }
                    MainActivity.this.getApplicationContext().getSharedPreferences(MainActivity.PREFS, 0).edit().putString(MainActivity.CRASH_KEY, stringWriter2).putString(MainActivity.NOTE_VERSION, MainActivity.this.versionName()).apply();
                } catch (Throwable unused) {
                }
                Thread.UncaughtExceptionHandler uncaughtExceptionHandler = defaultUncaughtExceptionHandler;
                if (uncaughtExceptionHandler != null) {
                    uncaughtExceptionHandler.uncaughtException(thread, th);
                }
            }
        });
    }

    private void showLastCrash() {
        try {
            SharedPreferences sharedPreferences = getSharedPreferences(PREFS, 0);
            String string = sharedPreferences.getString(CRASH_KEY, "");
            String string2 = sharedPreferences.getString(NOTE_KEY, "");
            /* a death recorded by another build says nothing about this one: drop it
               silently rather than open the app on a report that is not ours */
            String wrote = sharedPreferences.getString(NOTE_VERSION, "");
            if (wrote == null) {
                wrote = "";
            }
            String now = versionName();
            /* no stamp at all means the record was written before 0.3.48, when nothing
               stamped its build, so it belongs to another version just the same */
            if (now.length() > 0 && !now.equals(wrote)) {
                sharedPreferences.edit().remove(CRASH_KEY).remove(NOTE_KEY).remove(NOTE_VERSION).apply();
                return;
            }
            boolean z = (string2 == null || string2.length() <= 0 || "ready".equals(string2)) ? CUSTOM_NOTIFICATION_SOUND : true;
            if ((string == null || string.length() == 0) && !z) {
                return;
            }
            StringBuilder sb = new StringBuilder("ده تقرير آخر تشغيل، مش مشكلة في النسخة اللي شغالة دلوقتي.\nلو التطبيق فاتح تمام، اقفل الرسالة دي وخلاص.\n\nآخر خطوة: ");
            if (string2 == null || string2.length() == 0) {
                string2 = "—";
            }
            sb.append(string2);
            sb.append("\n\n");
            if (string != null && string.length() > 0) {
                if (string.length() > 1800) {
                    string = string.substring(0, 1800);
                }
                sb.append(string);
            } else {
                sb.append("مفيش استثناء جافا. يعني العملية ماتت من غير خطأ مسجّل (ريندرر أو نفاد ذاكرة).");
            }
            sharedPreferences.edit().remove(CRASH_KEY).remove(NOTE_KEY).remove(NOTE_VERSION).apply();
            new AlertDialog.Builder(this).setTitle("APEX — تقرير آخر تشغيل").setMessage(sb.toString()).setPositiveButton("تم", (DialogInterface.OnClickListener) null).show();
        } catch (Throwable unused) {
        }
    }

    static String channelId() {
        return CHANNEL;
    }

    private static NotificationChannel apexChannel() {
        MainActivity$$ExternalSyntheticApiModelOutline0.m$2();
        NotificationChannel m = MainActivity$$ExternalSyntheticApiModelOutline0.m(channelId(), "APEX", 3);
        m.setShowBadge(true);
        return m;
    }

    public static void postUpdateReady(Context context) {
        Notification.Builder builder;
        try {
            NotificationManager notificationManager = (NotificationManager) context.getSystemService("notification");
            if (notificationManager == null) {
                return;
            }
            if (Build.VERSION.SDK_INT >= 26) {
                notificationManager.createNotificationChannel(apexChannel());
            }
            Intent intent = new Intent(context, (Class<?>) MainActivity.class);
            intent.setAction("android.intent.action.MAIN");
            intent.addCategory("android.intent.category.LAUNCHER");
            intent.setFlags(335544320);
            PendingIntent activity = PendingIntent.getActivity(context, 0, intent, Build.VERSION.SDK_INT >= 23 ? 201326592 : 134217728);
            if (Build.VERSION.SDK_INT >= 26) {
                MainActivity$$ExternalSyntheticApiModelOutline0.m$1();
                builder = MainActivity$$ExternalSyntheticApiModelOutline0.m(context, channelId());
            } else {
                builder = new Notification.Builder(context);
            }
            builder.setSmallIcon(R.drawable.notif_small).setContentTitle("APEX").setContentText("التحديث جاهز — دوس لتفتح التطبيق").setAutoCancel(true).setContentIntent(activity);
            notificationManager.notify(4101, builder.build());
        } catch (RuntimeException unused) {
        }
    }

    /* JADX INFO: Access modifiers changed from: package-private */
    /* JADX WARN: Removed duplicated region for block: B:45:0x00ee  */
    /* JADX WARN: Removed duplicated region for block: B:48:0x00f6  */
    /* JADX WARN: Removed duplicated region for block: B:51:0x0113  */
    /* JADX WARN: Removed duplicated region for block: B:54:0x011c  */
    /* JADX WARN: Removed duplicated region for block: B:56:0x011d  */
    /*
        Code decompiled incorrectly, please refer to instructions dump.
        To view partially-correct add '--show-bad-code' argument
    */
    public static void postUpdateNotification(Context context, String version, String title, String body, String action) {
        try {
            NotificationManager notificationManager = (NotificationManager) context.getSystemService("notification");
            if (notificationManager == null) {
                return;
            }
            if (Build.VERSION.SDK_INT >= 26) {
                notificationManager.createNotificationChannel(apexChannel());
            }
            Intent intent = new Intent(context, (Class<?>) MainActivity.class);
            intent.setAction("android.intent.action.MAIN");
            intent.addCategory("android.intent.category.LAUNCHER");
            intent.setFlags(335544320);
            PendingIntent activity = PendingIntent.getActivity(context, 0, intent, Build.VERSION.SDK_INT >= 23 ? 201326592 : 134217728);

            RemoteViews small = new RemoteViews(context.getPackageName(), R.layout.notification_update_collapsed);
            small.setTextViewText(R.id.notifTitleSmall, title);
            small.setTextViewText(R.id.notifBodySmall, body);
            small.setImageViewResource(R.id.notifIconSmall, R.mipmap.ic_launcher_round);

            RemoteViews big = new RemoteViews(context.getPackageName(), R.layout.notification_update);
            big.setTextViewText(R.id.notifTitle, title);
            big.setTextViewText(R.id.notifBody, body);
            big.setTextViewText(R.id.notifVersion, version);
            big.setTextViewText(R.id.notifAction, action);
            big.setImageViewResource(R.id.notifIcon, R.drawable.notif_icon);
            big.setImageViewResource(R.id.notifWordmark, R.drawable.apex_wordmark);

            Notification.Builder builder;
            if (Build.VERSION.SDK_INT >= 26) {
                MainActivity$$ExternalSyntheticApiModelOutline0.m$1();
                builder = MainActivity$$ExternalSyntheticApiModelOutline0.m(context, channelId());
            } else {
                builder = new Notification.Builder(context);
            }
            builder.setSmallIcon(R.drawable.notif_small).setContentTitle(title).setContentText(body)
                    .setStyle(MainActivity$$ExternalSyntheticApiModelOutline0.m())
                    .setCustomContentView(small)
                    .setCustomBigContentView(big)
                    .setAutoCancel(true)
                    .setOnlyAlertOnce(true)
                    .setContentIntent(activity);
            notificationManager.notify(NOTIF_ID, builder.build());
        } catch (RuntimeException | LinkageError unused) {
        }
    }

    private static NotificationChannel reminderChannel() {
        MainActivity$$ExternalSyntheticApiModelOutline0.m$2();
        NotificationChannel m = MainActivity$$ExternalSyntheticApiModelOutline0.m(REMINDER_CHANNEL, "APEX", 3);
        m.setShowBadge(true);
        return m;
    }

    static void clearReminder(Context context) {
        try {
            NotificationManager notificationManager = (NotificationManager) context.getSystemService("notification");
            if (notificationManager != null) {
                notificationManager.cancel(REMINDER_NOTIF_ID);
            }
        } catch (RuntimeException unused) {
        }
    }

    /* the weekly measurement reminder: the shell draws it, so it shows even when
       the app has not been opened; the words and the photo come from what the page
       stored when it last knew the account's language and gender */
    public static void postReminderNotification(Context context) {
        try {
            NotificationManager notificationManager = (NotificationManager) context.getSystemService("notification");
            if (notificationManager == null) {
                return;
            }
            if (Build.VERSION.SDK_INT >= 26) {
                notificationManager.createNotificationChannel(reminderChannel());
            }
            SharedPreferences prefs = context.getSharedPreferences(PREFS, 0);
            String title = prefs.getString(REM_TITLE, "");
            String body = prefs.getString(REM_BODY, "");
            String open = prefs.getString(REM_OPEN, "");
            String clear = prefs.getString(REM_CLEAR, "");
            if (title == null || title.length() == 0) {
                title = "قياس الأسبوع";
            }
            if (body == null || body.length() == 0) {
                body = "الوزن و InBody والمقاسات — أنجز المهمة.";
            }
            if (open == null || open.length() == 0) {
                open = "افتح المهمة";
            }
            if (clear == null || clear.length() == 0) {
                clear = "مسح";
            }
            int photo = "f".equals(prefs.getString(REM_GENDER, "m")) ? R.drawable.notif_bebo : R.drawable.notif_maro;

            Intent launch = new Intent(context, (Class<?>) MainActivity.class);
            launch.setAction("android.intent.action.MAIN");
            launch.addCategory("android.intent.category.LAUNCHER");
            launch.setFlags(335544320);
            int pendingFlags = Build.VERSION.SDK_INT >= 23 ? 201326592 : 134217728;
            PendingIntent openIntent = PendingIntent.getActivity(context, 11, launch, pendingFlags);
            PendingIntent clearIntent = PendingIntent.getBroadcast(context, 12, new Intent(context, (Class<?>) ReminderClearReceiver.class), pendingFlags);

            RemoteViews small = new RemoteViews(context.getPackageName(), R.layout.notification_reminder_collapsed);
            small.setTextViewText(R.id.remTitleSmall, title);
            small.setTextViewText(R.id.remBodySmall, body);

            RemoteViews big = new RemoteViews(context.getPackageName(), R.layout.notification_reminder);
            big.setTextViewText(R.id.remTitle, title);
            big.setTextViewText(R.id.remBody, body);
            big.setTextViewText(R.id.remOpen, open);
            big.setTextViewText(R.id.remClear, clear);
            big.setImageViewResource(R.id.remPhoto, photo);
            big.setOnClickPendingIntent(R.id.remOpen, openIntent);
            big.setOnClickPendingIntent(R.id.remClear, clearIntent);

            Notification.Builder builder;
            if (Build.VERSION.SDK_INT >= 26) {
                MainActivity$$ExternalSyntheticApiModelOutline0.m$1();
                builder = MainActivity$$ExternalSyntheticApiModelOutline0.m(context, REMINDER_CHANNEL);
            } else {
                builder = new Notification.Builder(context);
            }
            builder.setSmallIcon(R.drawable.notif_small).setContentTitle(title).setContentText(body)
                    .setStyle(MainActivity$$ExternalSyntheticApiModelOutline0.m())
                    .setCustomContentView(small)
                    .setCustomBigContentView(big)
                    .setAutoCancel(true)
                    .setContentIntent(openIntent);
            notificationManager.notify(REMINDER_NOTIF_ID, builder.build());
        } catch (RuntimeException | LinkageError unused) {
        }
    }

    public void askNotificationsOnce() {
        int checkSelfPermission;
        try {
            if (Build.VERSION.SDK_INT < 33) {
                return;
            }
            SharedPreferences sharedPreferences = getSharedPreferences(PREFS, 0);
            if (sharedPreferences.getBoolean(ASKED, CUSTOM_NOTIFICATION_SOUND)) {
                return;
            }
            sharedPreferences.edit().putBoolean(ASKED, true).apply();
            checkSelfPermission = checkSelfPermission("android.permission.POST_NOTIFICATIONS");
            if (checkSelfPermission != 0) {
                requestPermissions(new String[]{"android.permission.POST_NOTIFICATIONS"}, 91);
            }
        } catch (RuntimeException unused) {
        }
    }

    @Override // android.app.Activity
    protected void onCreate(Bundle bundle) {
        super.onCreate(bundle);
        try {
            installCrashCatcher();
        } catch (Throwable unused) {
        }
        try {
            FirebaseAuthClient.configure(this);
        } catch (Throwable unused2) {
        }
        try {
            showLastCrash();
        } catch (Throwable unused3) {
        }
        try {
            markLaunch("فتح التطبيق");
        } catch (Throwable unused4) {
        }
        try {
            UpdateCheckJob.cancel(this);
            UpdateAlarm.schedule(this);
        } catch (Throwable unused5) {
        }
        try {
            ReminderJob.schedule(this);
        } catch (Throwable unused6b) {
        }
        try {
            if (!DOWNLOADING.get()) {
                ApexUpdateDownload.cleanStale(this);
            }
        } catch (Throwable unused6) {
        }
        WebView webView = new WebView(this);
        this.web = webView;
        webView.setBackgroundColor(ViewCompat.MEASURED_STATE_MASK);
        this.web.setOverScrollMode(2);
        this.web.setVerticalScrollBarEnabled(CUSTOM_NOTIFICATION_SOUND);
        this.web.setHorizontalScrollBarEnabled(CUSTOM_NOTIFICATION_SOUND);
        WebSettings settings = this.web.getSettings();
        settings.setJavaScriptEnabled(true);
        settings.setDomStorageEnabled(true);
        settings.setDatabaseEnabled(true);
        settings.setMediaPlaybackRequiresUserGesture(CUSTOM_NOTIFICATION_SOUND);
        settings.setAllowFileAccess(true);
        settings.setAllowContentAccess(true);
        settings.setAllowFileAccessFromFileURLs(true);
        settings.setAllowUniversalAccessFromFileURLs(true);
        settings.setJavaScriptCanOpenWindowsAutomatically(true);
        settings.setSupportMultipleWindows(CUSTOM_NOTIFICATION_SOUND);
        settings.setUseWideViewPort(true);
        settings.setLoadWithOverviewMode(true);
        settings.setSupportZoom(CUSTOM_NOTIFICATION_SOUND);
        settings.setBuiltInZoomControls(CUSTOM_NOTIFICATION_SOUND);
        settings.setDisplayZoomControls(CUSTOM_NOTIFICATION_SOUND);
        settings.setTextZoom(100);
        settings.setMixedContentMode(1);
        this.web.setWebViewClient(new WebViewClient() { // from class: com.omh.fitness.MainActivity.4
            @Override // android.webkit.WebViewClient
            public boolean shouldOverrideUrlLoading(WebView webView2, WebResourceRequest webResourceRequest) {
                return MainActivity.this.handleUri(webResourceRequest.getUrl());
            }

            @Override // android.webkit.WebViewClient
            public boolean shouldOverrideUrlLoading(WebView webView2, String str) {
                return MainActivity.this.handleUri(Uri.parse(str));
            }

            @Override // android.webkit.WebViewClient
            public boolean onRenderProcessGone(WebView webView2, RenderProcessGoneDetail renderProcessGoneDetail) {
                boolean unused7 = MainActivity.RENDERER_DIED = true;
                Log.w("APEX", "web renderer gone: rebuilding on the plain ground");
                try {
                    if (MainActivity.this.stage != null && webView2 != null) {
                        MainActivity.this.stage.removeView(webView2);
                    }
                } catch (RuntimeException unused8) {
                }
                try {
                    webView2.destroy();
                } catch (RuntimeException unused9) {
                }
                if (MainActivity.this.web == webView2) {
                    MainActivity.this.web = null;
                }
                try {
                    MainActivity.this.recreate();
                } catch (RuntimeException unused10) {
                }
                return true;
            }
        });
        this.web.setWebChromeClient(new WebChromeClient() { // from class: com.omh.fitness.MainActivity.5
            @Override // android.webkit.WebChromeClient
            public boolean onShowFileChooser(WebView webView2, ValueCallback<Uri[]> valueCallback, WebChromeClient.FileChooserParams fileChooserParams) {
                if (MainActivity.this.filePathCallback != null) {
                    MainActivity.this.filePathCallback.onReceiveValue(null);
                }
                MainActivity.this.filePathCallback = valueCallback;
                try {
                    Intent createIntent = fileChooserParams.createIntent();
                    createIntent.addCategory("android.intent.category.OPENABLE");
                    MainActivity.this.startActivityForResult(createIntent, 4101);
                    return true;
                } catch (Exception unused7) {
                    MainActivity.this.filePathCallback = null;
                    return MainActivity.CUSTOM_NOTIFICATION_SOUND;
                }
            }
        });
        this.web.addJavascriptInterface(new Bridge(), "AndroidBridge");
        FrameLayout frameLayout = new FrameLayout(this);
        this.stage = frameLayout;
        frameLayout.setBackgroundColor(ViewCompat.MEASURED_STATE_MASK);
        this.stage.addView(this.web, new FrameLayout.LayoutParams(-1, -1));
        setContentView(this.stage);
        raiseCurtain();
        this.web.loadUrl(RENDERER_DIED ? "file:///android_asset/www/index.html#safeground" : START_URL);
    }

    private void raiseCurtain() {
        if (this.stage == null || this.curtain != null) {
            return;
        }
        View view = new View(this);
        this.curtain = view;
        view.setBackgroundColor(ViewCompat.MEASURED_STATE_MASK);
        view.setClickable(CUSTOM_NOTIFICATION_SOUND);
        view.setFocusable(CUSTOM_NOTIFICATION_SOUND);
        this.stage.addView(view, new FrameLayout.LayoutParams(-1, -1));
        this.mainHandler.removeCallbacks(this.curtainOff);
        this.mainHandler.postDelayed(this.curtainOff, 1800L);
    }

    public void dropCurtain() {
        this.mainHandler.removeCallbacks(this.curtainOff);
        try {
            getWindow().setBackgroundDrawableResource(android.R.color.black);
        } catch (Throwable unused) {
        }
        final View view = this.curtain;
        if (view == null) {
            return;
        }
        this.curtain = null;
        try {
            tellPageReveal();
            view.animate().alpha(0.0f).setDuration(110L).withEndAction(new Runnable() { // from class: com.omh.fitness.MainActivity.6
                @Override // java.lang.Runnable
                public void run() {
                    if (MainActivity.this.stage != null) {
                        MainActivity.this.stage.removeView(view);
                    }
                }
            }).start();
        } catch (RuntimeException unused2) {
            FrameLayout frameLayout = this.stage;
            if (frameLayout != null) {
                frameLayout.removeView(view);
            }
        }
    }

    private void tellPageReveal() {
        try {
            WebView webView = this.web;
            if (webView != null) {
                webView.evaluateJavascript("window.OMHIntroReveal&&window.OMHIntroReveal()", null);
            }
        } catch (Throwable unused) {
        }
    }

    @Override // android.app.Activity
    protected void onNewIntent(Intent intent) {
        super.onNewIntent(intent);
        setIntent(intent);
        try {
            markLaunch("أمر فتح خارجي");
        } catch (Throwable unused) {
        }
        if (this.web == null) {
            recreate();
        } else {
            try {
                new Intent(this, (Class<?>) MainActivity.class).addFlags(131072);
            } catch (Throwable unused2) {
            }
        }
    }

    public boolean handleUri(Uri uri) {
        boolean z = CUSTOM_NOTIFICATION_SOUND;
        if (uri == null) {
            return CUSTOM_NOTIFICATION_SOUND;
        }
        String lowerCase = uri.getScheme() == null ? "" : uri.getScheme().toLowerCase();
        if (!lowerCase.equals("file") && !lowerCase.equals("about") && !lowerCase.equals("javascript")) {
            if (lowerCase.equals("mailto")) {
                return openMailto(uri);
            }
            z = true;
            try {
                startActivity(new Intent("android.intent.action.VIEW", uri));
            } catch (Exception unused) {
            }
        }
        return z;
    }

    public boolean openMailto(Uri uri) {
        String schemeSpecificPart;
        String substring;
        String substring2;
        if (uri != null && uri.getScheme() != null && uri.getScheme().equalsIgnoreCase("mailto") && (schemeSpecificPart = uri.getSchemeSpecificPart()) != null) {
            int indexOf = schemeSpecificPart.indexOf(63);
            if (indexOf < 0) {
                substring = "";
            } else {
                String substring3 = schemeSpecificPart.substring(0, indexOf);
                substring = schemeSpecificPart.substring(indexOf + 1);
                schemeSpecificPart = substring3;
            }
            if (!schemeSpecificPart.trim().equalsIgnoreCase(REPORT_EMAIL)) {
                return CUSTOM_NOTIFICATION_SOUND;
            }
            String str = null;
            String str2 = null;
            for (String str3 : substring.split("&")) {
                if (!str3.isEmpty()) {
                    int indexOf2 = str3.indexOf(61);
                    String substring4 = indexOf2 >= 0 ? str3.substring(0, indexOf2) : str3;
                    if (indexOf2 < 0) {
                        substring2 = "";
                    } else {
                        substring2 = str3.substring(indexOf2 + 1);
                    }
                    try {
                        String decode = URLDecoder.decode(substring4, "UTF-8");
                        String decode2 = URLDecoder.decode(substring2, "UTF-8");
                        if ("subject".equals(decode) && str == null) {
                            str = decode2;
                        } else if ("body".equals(decode) && str2 == null) {
                            str2 = decode2;
                        }
                    } catch (Exception unused) {
                    }
                }
            }
            Intent intent = new Intent("android.intent.action.SENDTO", Uri.parse("mailto:omh.apex@gmail.com"));
            if (str != null) {
                intent.putExtra("android.intent.extra.SUBJECT", str);
            }
            if (str2 != null) {
                intent.putExtra("android.intent.extra.TEXT", str2);
            }
            try {
                startActivity(intent);
                return true;
            } catch (Exception unused2) {
                Intent intent2 = new Intent("android.intent.action.SEND");
                intent2.setType("text/plain");
                intent2.putExtra("android.intent.extra.EMAIL", new String[]{REPORT_EMAIL});
                if (str != null) {
                    intent2.putExtra("android.intent.extra.SUBJECT", str);
                }
                if (str2 != null) {
                    intent2.putExtra("android.intent.extra.TEXT", str2);
                }
                try {
                    startActivity(Intent.createChooser(intent2, getString(R.string.report_mail_chooser)));
                    return true;
                } catch (Exception unused3) {
                    Toast.makeText(this, getString(R.string.no_email_app), 1).show();
                }
            }
        }
        return CUSTOM_NOTIFICATION_SOUND;
    }

    /* loaded from: classes.dex */
    private class Bridge {
        private Bridge() {
        }

        @JavascriptInterface
        public String launchLog() {
            return MainActivity.this.launchLog();
        }

        @JavascriptInterface
        public void note(String str) {
            try {
                SharedPreferences.Editor edit = MainActivity.this.getSharedPreferences(MainActivity.PREFS, 0).edit();
                if (str == null) {
                    str = "";
                }
                edit.putString(MainActivity.NOTE_KEY, str).putString(MainActivity.NOTE_VERSION, MainActivity.this.versionName()).apply();
            } catch (RuntimeException unused) {
            }
        }

        @JavascriptInterface
        public String lastCrash() {
            try {
                SharedPreferences sharedPreferences = MainActivity.this.getSharedPreferences(MainActivity.PREFS, 0);
                String string = sharedPreferences.getString(MainActivity.CRASH_KEY, "");
                String string2 = sharedPreferences.getString(MainActivity.NOTE_KEY, "");
                boolean z = true;
                boolean z2 = (string == null || string.length() <= 0) ? MainActivity.CUSTOM_NOTIFICATION_SOUND : true;
                if (string2 == null || string2.length() <= 0 || "ready".equals(string2)) {
                    z = MainActivity.CUSTOM_NOTIFICATION_SOUND;
                }
                if (!z2 && !z) {
                    return "";
                }
                StringBuilder sb = new StringBuilder("note=");
                if (string2 == null) {
                    string2 = "";
                }
                sb.append(string2);
                sb.append(" | crash=");
                if (string == null) {
                    string = "";
                } else if (string.length() > 600) {
                    string = string.substring(0, 600);
                }
                sb.append(string);
                return sb.toString();
            } catch (RuntimeException unused) {
                return "";
            }
        }

        @JavascriptInterface
        public void askNotifications() {
            MainActivity.this.askNotificationsOnce();
        }

        @JavascriptInterface
        public boolean notificationsAllowed() {
            boolean areNotificationsEnabled;
            int checkSelfPermission;
            try {
                if (Build.VERSION.SDK_INT >= 33) {
                    checkSelfPermission = MainActivity.this.checkSelfPermission("android.permission.POST_NOTIFICATIONS");
                    if (checkSelfPermission != 0) {
                        return MainActivity.CUSTOM_NOTIFICATION_SOUND;
                    }
                }
                if (Build.VERSION.SDK_INT < 24) {
                    return true;
                }
                NotificationManager notificationManager = (NotificationManager) MainActivity.this.getSystemService("notification");
                if (notificationManager != null) {
                    areNotificationsEnabled = notificationManager.areNotificationsEnabled();
                    if (areNotificationsEnabled) {
                        return true;
                    }
                }
                return MainActivity.CUSTOM_NOTIFICATION_SOUND;
            } catch (Throwable unused) {
                return true;
            }
        }

        @JavascriptInterface
        public void openNotifSettings() {
            Intent intent;
            try {
                if (Build.VERSION.SDK_INT >= 26) {
                    intent = new Intent("android.settings.APP_NOTIFICATION_SETTINGS");
                    intent.putExtra("android.provider.extra.APP_PACKAGE", MainActivity.this.getPackageName());
                } else {
                    Intent intent2 = new Intent("android.settings.APPLICATION_DETAILS_SETTINGS");
                    intent2.setData(Uri.parse("package:" + MainActivity.this.getPackageName()));
                    intent = intent2;
                }
                intent.setFlags(268435456);
                MainActivity.this.startActivity(intent);
            } catch (Throwable unused) {
            }
        }

        @JavascriptInterface
        public void saveNotifWording(String str, String str2, String str3) {
            try {
                SharedPreferences.Editor edit = MainActivity.this.getSharedPreferences(MainActivity.PREFS, 0).edit();
                if (str == null) {
                    str = "";
                }
                SharedPreferences.Editor putString = edit.putString("notif.title", str);
                if (str2 == null) {
                    str2 = "";
                }
                SharedPreferences.Editor putString2 = putString.putString("notif.body", str2);
                if (str3 == null) {
                    str3 = "";
                }
                putString2.putString("notif.action", str3).apply();
            } catch (RuntimeException unused) {
            }
        }

        @JavascriptInterface
        public void setReminder(final String gender, final String title, final String body, final String open, final String clear) {
            try {
                SharedPreferences.Editor edit = MainActivity.this.getSharedPreferences(MainActivity.PREFS, 0).edit();
                if (gender != null && gender.length() > 0) {
                    edit.putString(MainActivity.REM_GENDER, gender);
                }
                if (title != null && title.length() > 0) {
                    edit.putString(MainActivity.REM_TITLE, title);
                }
                if (body != null && body.length() > 0) {
                    edit.putString(MainActivity.REM_BODY, body);
                }
                if (open != null && open.length() > 0) {
                    edit.putString(MainActivity.REM_OPEN, open);
                }
                if (clear != null && clear.length() > 0) {
                    edit.putString(MainActivity.REM_CLEAR, clear);
                }
                edit.apply();
                ReminderJob.schedule(MainActivity.this);
            } catch (RuntimeException unused) {
            }
        }

        /* the day (0 = Sunday) and the time the weekly reminder fires at, from
           the picker; the shell owns the scheduling, so it re-arms from here */
        @JavascriptInterface
        public void setReminderTime(int i, int i2, int i3) {
            if (i < 0 || i > 6 || i2 < 0 || i2 > 23 || i3 < 0 || i3 > 59) {
                return;
            }
            try {
                getSharedPreferences(PREFS, 0).edit()
                    .putInt(REM_DAY, i).putInt(REM_HOUR, i2).putInt(REM_MINUTE, i3).apply();
                ReminderJob.schedule(MainActivity.this, true);
            } catch (RuntimeException unused) {
            }
        }

        public void notifyUpdate(final String str, final String str2, final String str3, final String str4) {
            MainActivity.this.ui.execute(new Runnable() { // from class: com.omh.fitness.MainActivity.Bridge.1
                @Override // java.lang.Runnable
                public void run() {
                    MainActivity.postUpdateNotification(MainActivity.this, str, str2, str3, str4);
                }
            });
        }

        @JavascriptInterface
        public void deleteAccount(final String str) {
            if (str == null || !str.matches("fb_[0-9]{1,12}")) {
                return;
            }
            new Thread(new Runnable() { // from class: com.omh.fitness.MainActivity.Bridge.2
                @Override // java.lang.Runnable
                public void run() {
                    String str2;
                    String str3;
                    String string = MainActivity.this.getString(R.string.firebase_web_api_key);
                    String str4 = MainActivity.this.firebaseIdToken;
                    if (MainActivity.this.googleIdToken != null && !MainActivity.this.googleIdToken.isEmpty()) {
                        FirebaseAuthClient.Result request = FirebaseAuthClient.request(string, "google", "", MainActivity.this.googleIdToken, "");
                        if (request.code.isEmpty() && request.idToken != null && !request.idToken.isEmpty()) {
                            str4 = request.idToken;
                            MainActivity.this.firebaseIdToken = request.idToken;
                            str2 = "exchanged";
                        } else if (request.code.isEmpty()) {
                            str2 = "exchange-empty";
                        } else {
                            str2 = "exchange-" + request.code;
                        }
                    } else {
                        str2 = "stored";
                    }
                    if (str4 == null || str4.isEmpty()) {
                        str3 = "NO_SESSION";
                    } else {
                        str3 = FirebaseAuthClient.deleteAccount(string, str4).code;
                    }
                    if (!str3.isEmpty()) {
                        str3 = str3 + " " + str2 + " " + Bridge.this.fingerprint(str4);
                    }
                    final String str3out = str3;
                    MainActivity.this.runOnUiThread(new Runnable() { // from class: com.omh.fitness.MainActivity.Bridge.2.1
                        @Override // java.lang.Runnable
                        public void run() {
                            if (MainActivity.this.web == null) {
                                return;
                            }
                            MainActivity.this.web.evaluateJavascript("window.OMHDeleteResult&&window.OMHDeleteResult(" + JSONObject.quote(str) + "," + JSONObject.quote(str3out) + ")", null);
                        }
                    });
                }
            }, "apex-firebase-delete").start();
        }

        public String fingerprint(String str) {
            String str2;
            if (str == null || str.isEmpty()) {
                return "tok=none";
            }
            try {
                byte[] digest = MessageDigest.getInstance("SHA-256").digest(str.getBytes(StandardCharsets.UTF_8));
                StringBuilder sb = new StringBuilder();
                for (int i = 0; i < 3; i++) {
                    sb.append(String.format("%02x", Integer.valueOf(digest[i])));
                }
                str2 = sb.toString();
            } catch (Exception unused) {
                str2 = "nohash";
            }
            return "tok=" + str.length() + ":" + str2;
        }

        @JavascriptInterface
        public void clearDeviceData() {
            MainActivity.this.ui.execute(new Runnable() { // from class: com.omh.fitness.MainActivity.Bridge.3
                @Override // java.lang.Runnable
                public void run() {
                    try {
                        MainActivity.this.getSharedPreferences(MainActivity.PREFS, 0).edit().clear().commit();
                    } catch (RuntimeException unused) {
                    }
                    try {
                        MainActivity.this.getSharedPreferences("auth_diagnostics", 0).edit().clear().commit();
                    } catch (RuntimeException unused2) {
                    }
                    try {
                        ApexUpdateDownload.cleanStale(MainActivity.this);
                    } catch (RuntimeException unused3) {
                    }
                    MainActivity.this.googleIdToken = null;
                    MainActivity.this.firebaseIdToken = null;
                }
            });
        }

        @JavascriptInterface
        public void verifyStatus(final String str) {
            if (str == null || !str.matches("fb_[0-9]{1,12}")) {
                return;
            }
            new Thread(new Runnable() { // from class: com.omh.fitness.MainActivity.Bridge.4
                @Override // java.lang.Runnable
                public void run() {
                    final String str2;
                    if (MainActivity.this.firebaseIdToken != null && !MainActivity.this.firebaseIdToken.isEmpty()) {
                        str2 = FirebaseAuthClient.lookupVerified(MainActivity.this.getString(R.string.firebase_web_api_key), MainActivity.this.firebaseIdToken) ? "true" : "false";
                    } else {
                        str2 = EnvironmentCompat.MEDIA_UNKNOWN;
                    }
                    MainActivity.this.runOnUiThread(new Runnable() { // from class: com.omh.fitness.MainActivity.Bridge.4.1
                        @Override // java.lang.Runnable
                        public void run() {
                            if (MainActivity.this.web == null) {
                                return;
                            }
                            MainActivity.this.web.evaluateJavascript("window.OMHVerifyStatus&&window.OMHVerifyStatus(" + JSONObject.quote(str) + "," + JSONObject.quote(str2) + ")", null);
                        }
                    });
                }
            }, "apex-verify-status").start();
        }

        @JavascriptInterface
        public void resendVerify(final String str) {
            if (str == null || !str.matches("fb_[0-9]{1,12}")) {
                return;
            }
            new Thread(new Runnable() { // from class: com.omh.fitness.MainActivity.Bridge.5
                @Override // java.lang.Runnable
                public void run() {
                    final String str2 = FirebaseAuthClient.resendVerify(MainActivity.this.getString(R.string.firebase_web_api_key), MainActivity.this.firebaseIdToken).code;
                    MainActivity.this.runOnUiThread(new Runnable() { // from class: com.omh.fitness.MainActivity.Bridge.5.1
                        @Override // java.lang.Runnable
                        public void run() {
                            if (MainActivity.this.web == null) {
                                return;
                            }
                            MainActivity.this.web.evaluateJavascript("window.OMHVerifySent&&window.OMHVerifySent(" + JSONObject.quote(str) + "," + JSONObject.quote(str2) + ")", null);
                        }
                    });
                }
            }, "apex-verify-send").start();
        }

        @JavascriptInterface
        public void introReady() {
            MainActivity.this.ui.execute(new Runnable() { // from class: com.omh.fitness.MainActivity.Bridge.6
                @Override // java.lang.Runnable
                public void run() {
                    MainActivity.this.dropCurtain();
                }
            });
        }

        @JavascriptInterface
        public void firebaseAuth(final String str, final String str2, final String str3, final String str4, final String str5) {
            if (str == null || !str.matches("fb_[0-9]{1,12}") || str2 == null || str3 == null || str4 == null || str5 == null) {
                return;
            }
            if ("login".equals(str2) || "create".equals(str2) || "reset".equals(str2) || "verify".equals(str2) || "vstatus".equals(str2)) {
                new Thread(new Runnable() { // from class: com.omh.fitness.MainActivity.Bridge.7
                    @Override // java.lang.Runnable
                    public void run() {
                        final FirebaseAuthClient.Result request = FirebaseAuthClient.request(MainActivity.this.getString(R.string.firebase_web_api_key), str2, str3, str4, str5);
                        if (request.idToken != null && !request.idToken.isEmpty()) {
                            MainActivity.this.firebaseIdToken = request.idToken;
                        }
                        MainActivity.this.runOnUiThread(new Runnable() { // from class: com.omh.fitness.MainActivity.Bridge.7.1
                            @Override // java.lang.Runnable
                            public void run() {
                                if (MainActivity.this.web == null || !MainActivity.START_URL.equals(MainActivity.this.web.getUrl())) {
                                    return;
                                }
                                WebView webView = MainActivity.this.web;
                                StringBuilder sb = new StringBuilder("window.OMHFirebaseResult&&window.OMHFirebaseResult(");
                                sb.append(JSONObject.quote(str));
                                sb.append(",");
                                sb.append(JSONObject.quote(request.code));
                                sb.append(",");
                                sb.append(JSONObject.quote(request.uid));
                                sb.append(",");
                                sb.append(JSONObject.quote(request.email));
                                sb.append(",");
                                sb.append(JSONObject.quote(""));
                                sb.append(",");
                                sb.append(request.verified ? "true" : "false");
                                sb.append(")");
                                webView.evaluateJavascript(sb.toString(), null);
                            }
                        });
                    }
                }, "apex-firebase-auth").start();
            }
        }

        @JavascriptInterface
        public void firebaseUpdate(final String str, String str2, final String str3, final String str4, final String str5) {
            if (str == null || !str.matches("fb_[0-9]{1,12}") || str2 == null || str3 == null || str4 == null || str5 == null || !"chpw".equals(str2)) {
                return;
            }
            new Thread(new Runnable() { // from class: com.omh.fitness.MainActivity.Bridge.8
                @Override // java.lang.Runnable
                public void run() {
                    final FirebaseAuthClient.Result updatePassword = FirebaseAuthClient.updatePassword(MainActivity.this.getString(R.string.firebase_web_api_key), str3, str4, str5);
                    MainActivity.this.runOnUiThread(new Runnable() { // from class: com.omh.fitness.MainActivity.Bridge.8.1
                        @Override // java.lang.Runnable
                        public void run() {
                            if (MainActivity.this.web == null || !MainActivity.START_URL.equals(MainActivity.this.web.getUrl())) {
                                return;
                            }
                            MainActivity.this.web.evaluateJavascript("window.OMHFirebaseResult&&window.OMHFirebaseResult(" + JSONObject.quote(str) + "," + JSONObject.quote(updatePassword.code) + ")", null);
                        }
                    });
                }
            }, "apex-firebase-update").start();
        }

        @JavascriptInterface
        public void httpGet(final String str, final String str2) {
            final String token = str2 == null ? "" : str2;
            new Thread(new Runnable() {
                @Override // java.lang.Runnable
                public void run() {
                    String body = null;
                    boolean ok = false;
                    HttpURLConnection conn = null;
                    try {
                        URL u = new URL(str);
                        if (!"https".equalsIgnoreCase(u.getProtocol())) {
                            throw new IllegalArgumentException("https only");
                        }
                        conn = (HttpURLConnection) u.openConnection();
                        conn.setConnectTimeout(7000);
                        conn.setReadTimeout(7000);
                        conn.setInstanceFollowRedirects(true);
                        conn.setRequestProperty("Accept", "application/vnd.github+json");
                        conn.setRequestProperty("User-Agent", "APEX-Android");
                        int code = conn.getResponseCode();
                        InputStream in = (code >= 200 && code < 400) ? conn.getInputStream() : conn.getErrorStream();
                        ByteArrayOutputStream buf = new ByteArrayOutputStream();
                        if (in != null) {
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
                        }
                        body = new String(buf.toByteArray(), "UTF-8");
                        ok = code >= 200 && code < 400 && body.length() > 0;
                    } catch (Exception ignored) {
                    } finally {
                        if (conn != null) {
                            try {
                                conn.disconnect();
                            } catch (RuntimeException unused) {
                            }
                        }
                    }
                    final boolean didOk = ok;
                    final String text = body == null ? "" : body;
                    MainActivity.this.runOnUiThread(new Runnable() {
                        @Override // java.lang.Runnable
                        public void run() {
                            if (MainActivity.this.web == null) {
                                return;
                            }
                            MainActivity.this.web.evaluateJavascript("window.OMHUpdateNativeResult&&window.OMHUpdateNativeResult(" + JSONObject.quote(token) + "," + didOk + "," + JSONObject.quote(text) + ")", null);
                        }
                    });
                }
            }, "apex-http").start();
        }

        @JavascriptInterface
        public void googleSignIn(final String str) {
            if (str == null || !str.matches("fb_[0-9]{1,12}")) {
                return;
            }
            MainActivity.this.ui.execute(new Runnable() { // from class: com.omh.fitness.MainActivity.Bridge.10
                @Override // java.lang.Runnable
                public void run() {
                    MainActivity.this.startGoogleSignIn(str);
                }
            });
        }

        @JavascriptInterface
        public void clearGoogleSession() {
            MainActivity.this.ui.execute(new Runnable() { // from class: com.omh.fitness.MainActivity.Bridge.11
                @Override // java.lang.Runnable
                public void run() {
                    try {
                        CredentialManager.create(MainActivity.this).clearCredentialStateAsync(new ClearCredentialStateRequest(), null, MainActivity.this.ui, new CredentialManagerCallback<Void, ClearCredentialException>() { // from class: com.omh.fitness.MainActivity.Bridge.11.1
                            @Override // androidx.credentials.CredentialManagerCallback
                            public void onError(ClearCredentialException clearCredentialException) {
                            }

                            @Override // androidx.credentials.CredentialManagerCallback
                            public void onResult(Void r1) {
                            }
                        });
                    } catch (Exception | LinkageError unused) {
                    }
                    try {
                        GoogleSignIn.getClient((Activity) MainActivity.this, GoogleSignInOptions.DEFAULT_SIGN_IN).signOut();
                    } catch (Exception | LinkageError unused2) {
                    }
                }
            });
        }

        @JavascriptInterface
        public String lastGoogleDiagnostic() {
            try {
                return MainActivity.this.getSharedPreferences("auth_diagnostics", 0).getString("google_code", "");
            } catch (RuntimeException unused) {
                return "";
            }
        }

        @JavascriptInterface
        public void clearGoogleDiagnostic() {
            try {
                MainActivity.this.getSharedPreferences("auth_diagnostics", 0).edit().remove("google_code").apply();
            } catch (RuntimeException unused) {
            }
        }

        @JavascriptInterface
        public void installApk(final String str) {
            if (!ApexUpdateDownload.isAssetUrl(str) || !MainActivity.DOWNLOADING.compareAndSet(MainActivity.CUSTOM_NOTIFICATION_SOUND, true)) {
                MainActivity.this.updateResult("failed");
            } else {
                new Thread(new Runnable() { // from class: com.omh.fitness.MainActivity.Bridge.12
                    @Override // java.lang.Runnable
                    public void run() {
                        try {
                            ApexUpdateDownload.prepare(MainActivity.this, str, new ApexUpdateDownload.Progress() { // from class: com.omh.fitness.MainActivity.Bridge.12.1
                                @Override // com.omh.fitness.ApexUpdateDownload.Progress
                                public void report(int i) {
                                    MainActivity.this.updateCallback("OMHInstallProgress", String.valueOf(i));
                                }
                            });
                            MainActivity.this.ui.execute(new Runnable() { // from class: com.omh.fitness.MainActivity.Bridge.12.2
                                @Override // java.lang.Runnable
                                public void run() {
                                    try {
                                        try {
                                            Uri uri = ApexUpdateProvider.uri(MainActivity.this.getPackageName());
                                            Intent intent = new Intent("android.intent.action.VIEW");
                                            intent.setDataAndType(uri, "application/vnd.android.package-archive");
                                            intent.addFlags(1);
                                            intent.addFlags(268435456);
                                            MainActivity.this.startActivity(intent);
                                            MainActivity.this.updateResult("started");
                                            MainActivity.this.finishAndRemoveTask();
                                        } catch (Exception unused) {
                                            MainActivity.this.updateResult("failed");
                                        }
                                    } finally {
                                        MainActivity.DOWNLOADING.set(MainActivity.CUSTOM_NOTIFICATION_SOUND);
                                    }
                                }
                            });
                        } catch (Exception unused) {
                            MainActivity.DOWNLOADING.set(MainActivity.CUSTOM_NOTIFICATION_SOUND);
                            MainActivity.this.updateResult("failed");
                        }
                    }
                }, MainActivity.channelId()).start();
            }
        }

        @JavascriptInterface
        public boolean openReleaseUrl(String str) {
            if (str == null) {
                return MainActivity.CUSTOM_NOTIFICATION_SOUND;
            }
            Uri parse = Uri.parse(str);
            String encodedPath = parse.getEncodedPath();
            if ("https".equalsIgnoreCase(parse.getScheme()) && "github.com".equalsIgnoreCase(parse.getEncodedAuthority()) && parse.getEncodedQuery() == null && parse.getEncodedFragment() == null && encodedPath != null && encodedPath.matches("(?i)/OMH-APEX-O/APEX/releases/(tag/[A-Za-z0-9._-]+|download/[A-Za-z0-9._-]+/[A-Za-z0-9._-]+[.]apk)")) {
                try {
                    Intent intent = new Intent("android.intent.action.VIEW", parse);
                    intent.addCategory("android.intent.category.BROWSABLE");
                    MainActivity.this.startActivity(intent);
                    return true;
                } catch (Exception unused) {
                }
            }
            return MainActivity.CUSTOM_NOTIFICATION_SOUND;
        }

        @JavascriptInterface
        public boolean openMailto(String str) {
            if (str == null || !str.toLowerCase(Locale.ROOT).startsWith(MailTo.MAILTO_SCHEME)) {
                return MainActivity.CUSTOM_NOTIFICATION_SOUND;
            }
            final Uri parse = Uri.parse(str);
            MainActivity.this.ui.execute(new Runnable() { // from class: com.omh.fitness.MainActivity.Bridge.13
                @Override // java.lang.Runnable
                public void run() {
                    MainActivity.this.openMailto(parse);
                }
            });
            return true;
        }

        @JavascriptInterface
        public void showToast(final String str) {
            if (str == null) {
                return;
            }
            final String message = str.length() > 200 ? str.substring(0, 200) : str;
            MainActivity.this.ui.execute(new Runnable() { // from class: com.omh.fitness.MainActivity.Bridge.14
                @Override // java.lang.Runnable
                public void run() {
                    Toast.makeText(MainActivity.this, message, 0).show();
                }
            });
        }

        @JavascriptInterface
        public String appVersion() {
            try {
                return MainActivity.this.versionName();
            } catch (Throwable unused) {
                return "";
            }
        }

        @JavascriptInterface
        public String deviceInfo() {
            try {
                JSONObject jSONObject = new JSONObject();
                String trim = Build.MODEL == null ? "" : Build.MODEL.trim();
                String trim2 = Build.MANUFACTURER != null ? Build.MANUFACTURER.trim() : "";
                if (!trim.isEmpty() && !trim2.isEmpty() && !trim.toLowerCase(Locale.ROOT).startsWith(trim2.toLowerCase(Locale.ROOT))) {
                    trim = trim2 + " " + trim;
                }
                jSONObject.put("model", trim);
                jSONObject.put("android", Build.VERSION.RELEASE + " (API " + Build.VERSION.SDK_INT + ")");
                return jSONObject.toString();
            } catch (Exception unused) {
                return "{}";
            }
        }

        @JavascriptInterface
        public void log(String str, String str2) {
            String substring;
            if (str == null) {
                substring = "APEX";
            } else {
                try {
                    substring = str.substring(0, Math.min(24, str.length()));
                } catch (RuntimeException unused) {
                    return;
                }
            }
            if (str2 == null) {
                str2 = "";
            } else if (str2.length() > 3000) {
                str2 = str2.substring(0, AuthApiStatusCodes.AUTH_API_INVALID_CREDENTIALS);
            }
            Log.e("APEX", substring + " :: " + str2);
        }
    }

    public void updateResult(String str) {
        updateCallback("OMHInstallResult", JSONObject.quote(str));
    }

    public void updateCallback(final String str, final String str2) {
        this.ui.execute(new Runnable() { // from class: com.omh.fitness.MainActivity.7
            @Override // java.lang.Runnable
            public void run() {
                if (MainActivity.this.web == null || !MainActivity.START_URL.equals(MainActivity.this.web.getUrl())) {
                    return;
                }
                MainActivity.this.web.evaluateJavascript("window." + str + "&&window." + str + "(" + str2 + ")", null);
            }
        });
    }

    public boolean googleAt(String str, String str2) {
        if (!str.equals(this.googlePendingId) || !str2.equals(this.googleStage) || isFinishing() || isDestroyed()) {
            return CUSTOM_NOTIFICATION_SOUND;
        }
        return true;
    }

    private void googleDiagnostic(String str) {
        try {
            getSharedPreferences("auth_diagnostics", 0).edit().putString("google_code", str).commit();
        } catch (RuntimeException unused) {
        }
    }

    public String googleException(Throwable th) {
        return th instanceof LinkageError ? "LINKAGE" : th instanceof SecurityException ? "SECURITY" : th instanceof ActivityNotFoundException ? "ACTIVITY_MISSING" : th instanceof IllegalStateException ? "STATE" : "UNAVAILABLE";
    }

    public void returnGoogle(String str, FirebaseAuthClient.Result result, String str2, String str3) {
        if (str.equals(this.googlePendingId)) {
            this.googlePendingId = null;
            Runnable runnable = this.googleTimeout;
            if (runnable != null) {
                this.mainHandler.removeCallbacks(runnable);
            }
            this.googleTimeout = null;
            CancellationSignal cancellationSignal = this.googleRequest;
            this.googleRequest = null;
            if (cancellationSignal != null) {
                try {
                    cancellationSignal.cancel();
                } catch (RuntimeException unused) {
                }
            }
            googleDiagnostic(str3);
            WebView webView = this.web;
            if (webView == null || !START_URL.equals(webView.getUrl())) {
                return;
            }
            try {
                WebView webView2 = this.web;
                StringBuilder sb = new StringBuilder("window.OMHFirebaseResult&&window.OMHFirebaseResult(");
                sb.append(JSONObject.quote(str));
                sb.append(",");
                sb.append(JSONObject.quote(result.code));
                sb.append(",");
                sb.append(JSONObject.quote(result.uid));
                sb.append(",");
                sb.append(JSONObject.quote(result.email));
                sb.append(",");
                if (str2 == null) {
                    str2 = "";
                }
                sb.append(JSONObject.quote(str2));
                sb.append(",");
                sb.append(result.verified ? "true" : "false");
                sb.append(",");
                if (str3 == null) {
                    str3 = "";
                }
                sb.append(JSONObject.quote(str3));
                sb.append(")");
                webView2.evaluateJavascript(sb.toString(), null);
            } catch (RuntimeException unused2) {
            }
        }
    }

    public void googleFailure(String str, String str2, String str3) {
        returnGoogle(str, FirebaseAuthClient.Result.fail(str2), "", str3);
    }

    public void startGoogleSignIn(final String str) {
        WebView webView = this.web;
        if (webView != null && START_URL.equals(webView.getUrl()) && this.googlePendingId == null) {
            this.googlePendingId = str;
            this.googleStage = "START";
            googleDiagnostic("START_PENDING");
            Runnable runnable = new Runnable() { // from class: com.omh.fitness.MainActivity.8
                @Override // java.lang.Runnable
                public void run() {
                    MainActivity.this.googleFailure(str, "GOOGLE_UNAVAILABLE", MainActivity.this.googleStage + "_TIMEOUT");
                }
            };
            this.googleTimeout = runnable;
            this.mainHandler.postDelayed(runnable, 240000L);
            try {
                if (getString(R.string.google_web_client_id).isEmpty() || getString(R.string.firebase_web_api_key).isEmpty()) {
                    googleFailure(str, "GOOGLE_UNAVAILABLE", "CONFIG_MISSING");
                    return;
                }
                int isGooglePlayServicesAvailable = GoogleApiAvailability.getInstance().isGooglePlayServicesAvailable(this);
                if (isGooglePlayServicesAvailable != 0) {
                    googleFailure(str, "GOOGLE_UNAVAILABLE", "PLAY_SERVICES_" + isGooglePlayServicesAvailable);
                } else if (Build.VERSION.SDK_INT < 34) {
                    startLegacyGoogle(str, "OLDER_ANDROID");
                } else {
                    startCredentialGoogle(str);
                }
            } catch (Exception | LinkageError e) {
                googleFailure(str, "GOOGLE_UNAVAILABLE", "START_" + googleException(e));
            }
        }
    }

    private void startCredentialGoogle(final String str) {
        this.googleStage = "CM";
        googleDiagnostic("CM_PENDING");
        this.googleRequest = new CancellationSignal();
        try {
            CredentialManager.create(this).getCredentialAsync(this, new GetCredentialRequest.Builder().addCredentialOption(new GetSignInWithGoogleOption.Builder(getString(R.string.google_web_client_id)).build()).build(), this.googleRequest, this.ui, new CredentialManagerCallback<GetCredentialResponse, GetCredentialException>() { // from class: com.omh.fitness.MainActivity.9
                @Override // androidx.credentials.CredentialManagerCallback
                public void onResult(GetCredentialResponse getCredentialResponse) {
                    if (MainActivity.this.googleAt(str, "CM")) {
                        try {
                            Credential credential = getCredentialResponse.getCredential();
                            if ((credential instanceof CustomCredential) && GoogleIdTokenCredential.TYPE_GOOGLE_ID_TOKEN_CREDENTIAL.equals(credential.getType())) {
                                GoogleIdTokenCredential createFrom = GoogleIdTokenCredential.createFrom(credential.getData());
                                MainActivity.this.firebaseGoogle(str, createFrom.getIdToken(), createFrom.getDisplayName());
                            } else {
                                MainActivity.this.startLegacyGoogle(str, "CM_WRONG_CREDENTIAL");
                            }
                        } catch (Exception | LinkageError e) {
                            MainActivity.this.startLegacyGoogle(str, "CM_" + MainActivity.this.googleException(e));
                        }
                    }
                }

                @Override // androidx.credentials.CredentialManagerCallback
                public void onError(GetCredentialException getCredentialException) {
                    if (MainActivity.this.googleAt(str, "CM")) {
                        if (getCredentialException instanceof GetCredentialCancellationException) {
                            MainActivity.this.googleFailure(str, "GOOGLE_CANCELLED", "CM_CANCELLED");
                        } else {
                            MainActivity.this.startLegacyGoogle(str, getCredentialException instanceof NoCredentialException ? "CM_NO_ACCOUNT" : "CM_UNAVAILABLE");
                        }
                    }
                }
            });
        } catch (Exception | LinkageError e) {
            startLegacyGoogle(str, "CM_" + googleException(e));
        }
    }

    public void startLegacyGoogle(String str, String str2) {
        if (!str.equals(this.googlePendingId) || isFinishing() || isDestroyed()) {
            return;
        }
        this.googleStage = "LEGACY";
        this.googleLegacyFrom = str2;
        googleDiagnostic(str2 + "/LEGACY_PENDING");
        try {
            startActivityForResult(GoogleSignIn.getClient((Activity) this, new GoogleSignInOptions.Builder(GoogleSignInOptions.DEFAULT_SIGN_IN).requestEmail().requestIdToken(getString(R.string.google_web_client_id)).build()).getSignInIntent(), GOOGLE_LEGACY_RESULT);
        } catch (Exception | LinkageError e) {
            googleFailure(str, "GOOGLE_UNAVAILABLE", str2 + "/LEGACY_" + googleException(e));
        }
    }

    @Override // android.app.Activity
    protected void onActivityResult(int i, int i2, Intent intent) {
        Uri[] uriArr;
        super.onActivityResult(i, i2, intent);
        if (i == 4101) {
            ValueCallback<Uri[]> valueCallback = this.filePathCallback;
            if (valueCallback == null) {
                return;
            }
            if (i2 == -1 && intent != null) {
                if (intent.getClipData() != null && intent.getClipData().getItemCount() > 0) {
                    int itemCount = intent.getClipData().getItemCount();
                    uriArr = new Uri[itemCount];
                    for (int i3 = 0; i3 < itemCount; i3++) {
                        uriArr[i3] = intent.getClipData().getItemAt(i3).getUri();
                    }
                } else {
                    uriArr = intent.getData() != null ? new Uri[]{intent.getData()} : null;
                }
                this.filePathCallback.onReceiveValue(uriArr);
                this.filePathCallback = null;
                return;
            }
            valueCallback.onReceiveValue(null);
            this.filePathCallback = null;
            return;
        }
        String str = this.googlePendingId;
        if (i == GOOGLE_LEGACY_RESULT && str != null && googleAt(str, "LEGACY")) {
            String str2 = "GOOGLE_UNAVAILABLE";
            if (intent == null) {
                googleFailure(str, "GOOGLE_UNAVAILABLE", this.googleLegacyFrom + "/LEGACY_NO_RESULT");
                return;
            }
            try {
                GoogleSignInAccount result = GoogleSignIn.getSignedInAccountFromIntent(intent).getResult(ApiException.class);
                firebaseGoogle(str, result.getIdToken(), result.getDisplayName());
            } catch (ApiException e) {
                int statusCode = e.getStatusCode();
                if (statusCode == 12501) {
                    str2 = "GOOGLE_CANCELLED";
                }
                googleFailure(str, str2, this.googleLegacyFrom + "/LEGACY_" + statusCode);
            } catch (Exception e2) {
                googleFailure(str, "GOOGLE_UNAVAILABLE", this.googleLegacyFrom + "/LEGACY_" + googleException(e2));
            } catch (LinkageError e3) {
                googleFailure(str, "GOOGLE_UNAVAILABLE", this.googleLegacyFrom + "/LEGACY_" + googleException(e3));
            }
        }
    }

    public void firebaseGoogle(final String str, final String str2, final String str3) {
        String str4;
        if ("LEGACY".equals(this.googleStage)) {
            str4 = this.googleLegacyFrom + "/LEGACY";
        } else {
            str4 = "CM";
        }
        this.googleStage = "FIREBASE";
        googleDiagnostic(str4 + "/FIREBASE_PENDING");
        this.googleIdToken = str2;
        if (str2 == null || str2.isEmpty()) {
            googleFailure(str, "GOOGLE_UNAVAILABLE", str4 + "/TOKEN_MISSING");
            return;
        }
        try {
            final String str5 = str4;
            new Thread(new Runnable() { // from class: com.omh.fitness.MainActivity.10
                @Override // java.lang.Runnable
                public void run() {
                    FirebaseAuthClient.Result result;
                    try {
                        result = FirebaseAuthClient.request(MainActivity.this.getString(R.string.firebase_web_api_key), "google", "", str2, "");
                    } catch (Exception | LinkageError unused) {
                        result = FirebaseAuthClient.Result.fail("GOOGLE_UNAVAILABLE");
                    }
                    final FirebaseAuthClient.Result fail = result;
                    MainActivity.this.ui.execute(new Runnable() { // from class: com.omh.fitness.MainActivity.10.1
                        @Override // java.lang.Runnable
                        public void run() {
                            if (fail.idToken != null && !fail.idToken.isEmpty()) {
                                MainActivity.this.firebaseIdToken = fail.idToken;
                            }
                            if (MainActivity.this.googleAt(str, "FIREBASE")) {
                                MainActivity mainActivity = MainActivity.this;
                                String str6 = str;
                                FirebaseAuthClient.Result result = fail;
                                String str7 = str3;
                                StringBuilder sb = new StringBuilder();
                                sb.append(str5);
                                sb.append("/FIREBASE_");
                                sb.append(fail.code.isEmpty() ? "OK" : fail.code);
                                mainActivity.returnGoogle(str6, result, str7, sb.toString());
                            }
                        }
                    });
                }
            }, "apex-google-auth").start();
        } catch (Exception | LinkageError e) {
            googleFailure(str, "GOOGLE_UNAVAILABLE", str4 + "/FIREBASE_" + googleException(e));
        }
    }

    @Override // android.app.Activity
    public void onBackPressed() {
        WebView webView = this.web;
        if (webView == null) {
            closeApp();
            return;
        }
        try {
            webView.evaluateJavascript("(function(){try{return !!(window.OMHBack&&window.OMHBack());}catch(e){return false;}})()", new ValueCallback<String>() { // from class: com.omh.fitness.MainActivity.11
                @Override // android.webkit.ValueCallback
                public void onReceiveValue(String str) {
                    if (str == null || !str.contains("true")) {
                        MainActivity.this.closeApp();
                    }
                }
            });
        } catch (RuntimeException unused) {
            closeApp();
        }
    }

    public void closeApp() {
        super.onBackPressed();
    }

    @Override // android.app.Activity
    protected void onPause() {
        WebView webView = this.web;
        if (webView != null) {
            webView.onPause();
        }
        super.onPause();
    }

    @Override // android.app.Activity
    protected void onResume() {
        super.onResume();
        WebView webView = this.web;
        if (webView != null) {
            webView.onResume();
        }
    }

    @Override // android.app.Activity
    protected void onDestroy() {
        this.googlePendingId = null;
        Runnable runnable = this.googleTimeout;
        if (runnable != null) {
            this.mainHandler.removeCallbacks(runnable);
        }
        this.mainHandler.removeCallbacks(this.curtainOff);
        try {
            CancellationSignal cancellationSignal = this.googleRequest;
            if (cancellationSignal != null) {
                cancellationSignal.cancel();
            }
        } catch (RuntimeException unused) {
        }
        WebView webView = this.web;
        if (webView != null) {
            webView.loadUrl("about:blank");
            this.web.destroy();
            this.web = null;
        }
        super.onDestroy();
    }
}
