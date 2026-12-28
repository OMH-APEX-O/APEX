package com.omh.fitness;

import android.content.ContentProvider;
import android.content.ContentValues;
import android.database.Cursor;
import android.database.MatrixCursor;
import android.net.Uri;
import android.os.ParcelFileDescriptor;
import java.io.File;
import java.io.FileNotFoundException;

/* loaded from: classes.dex */
public final class ApexUpdateProvider extends ContentProvider {
    private static final String NAME = "APEX-update.apk";

    @Override // android.content.ContentProvider
    public boolean onCreate() {
        return true;
    }

    public static Uri uri(String str) {
        return Uri.parse("content://" + str + ".apex-update/APEX-update.apk");
    }

    private File update(Uri uri) throws FileNotFoundException {
        if (getContext() == null || !uri(getContext().getPackageName()).equals(uri)) {
            throw new FileNotFoundException();
        }
        File file = new File(new File(getContext().getCacheDir(), "apex-updates"), NAME);
        if (file.isFile()) {
            return file;
        }
        throw new FileNotFoundException();
    }

    @Override // android.content.ContentProvider
    public ParcelFileDescriptor openFile(Uri uri, String str) throws FileNotFoundException {
        if (!"r".equals(str)) {
            throw new FileNotFoundException();
        }
        return ParcelFileDescriptor.open(update(uri), 268435456);
    }

    @Override // android.content.ContentProvider
    public String getType(Uri uri) {
        return "application/vnd.android.package-archive";
    }

    @Override // android.content.ContentProvider
    public Cursor query(Uri uri, String[] strArr, String str, String[] strArr2, String str2) {
        if (strArr == null) {
            strArr = new String[]{"_display_name", "_size"};
        }
        MatrixCursor matrixCursor = new MatrixCursor(strArr, 1);
        try {
            File update = update(uri);
            Object[] objArr = new Object[strArr.length];
            for (int i = 0; i < strArr.length; i++) {
                if (!"_display_name".equals(strArr[i])) {
                    if ("_size".equals(strArr[i])) {
                        objArr[i] = Long.valueOf(update.length());
                    }
                } else {
                    objArr[i] = NAME;
                }
            }
            matrixCursor.addRow(objArr);
        } catch (FileNotFoundException unused) {
        }
        return matrixCursor;
    }

    @Override // android.content.ContentProvider
    public Uri insert(Uri uri, ContentValues contentValues) {
        throw new UnsupportedOperationException();
    }

    @Override // android.content.ContentProvider
    public int delete(Uri uri, String str, String[] strArr) {
        throw new UnsupportedOperationException();
    }

    @Override // android.content.ContentProvider
    public int update(Uri uri, ContentValues contentValues, String str, String[] strArr) {
        throw new UnsupportedOperationException();
    }
}
