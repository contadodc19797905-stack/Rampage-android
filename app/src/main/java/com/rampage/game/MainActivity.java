package com.rampage.game;

import android.app.Activity;
import android.os.Bundle;
import android.view.View;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.webkit.WebChromeClient;

public class MainActivity extends Activity {
 WebView web;

 @Override public void onCreate(Bundle b) {
  super.onCreate(b);

  getWindow().getDecorView().setSystemUiVisibility(
   View.SYSTEM_UI_FLAG_FULLSCREEN |
   View.SYSTEM_UI_FLAG_HIDE_NAVIGATION |
   View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY
  );

  web = new WebView(this);
  web.getSettings().setJavaScriptEnabled(true);
  web.getSettings().setDomStorageEnabled(true);
  web.getSettings().setAllowFileAccess(true);
  web.getSettings().setMediaPlaybackRequiresUserGesture(false);
  web.setWebViewClient(new WebViewClient());
  web.setWebChromeClient(new WebChromeClient());
  setContentView(web);
  web.loadUrl("file:///android_asset/index.html");
 }

 @Override public void onBackPressed() {
  if(web.canGoBack()) web.goBack();
  else super.onBackPressed();
 }
}
