# Intellect in your own Android app (WebView)

If you build an app that opens your Intellect page (`https://your-ha/intellect`), most problems come from WebView settings.
Open Intellect > Settings > Notifications > **This device** to see which one is missing.

## Settings that Intellect needs

```kotlin
class MainActivity : AppCompatActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        val web = WebView(this)
        setContentView(web)

        with(web.settings) {
            javaScriptEnabled = true
            domStorageEnabled = true                    // Intellect keeps this device's choices here
            mediaPlaybackRequiresUserGesture = false    // camera sound and the chime
            useWideViewPort = false                     // otherwise the page looks zoomed out
            loadWithOverviewMode = false
            mixedContentMode = WebSettings.MIXED_CONTENT_NEVER_ALLOW
            setSupportZoom(false)
        }
        web.setLayerType(View.LAYER_TYPE_HARDWARE, null)

        web.webViewClient = WebViewClient()
        web.webChromeClient = object : WebChromeClient() {
            // Talk (microphone): grant it when the app has the permission
            override fun onPermissionRequest(request: PermissionRequest) {
                runOnUiThread { request.grant(request.resources) }
            }
        }
        web.loadUrl("https://your-ha/intellect")
    }
}
```

Also in `AndroidManifest.xml`:

```xml
<uses-permission android:name="android.permission.INTERNET"/>
<uses-permission android:name="android.permission.RECORD_AUDIO"/>
<uses-permission android:name="android.permission.MODIFY_AUDIO_SETTINGS"/>
```

Ask for `RECORD_AUDIO` at run time before Talk is used. In the activity, use
`android:configChanges="orientation|screenSize|keyboardHidden"` so turning the phone does not reload the page.

## Blank or wrongly sized page

- Put the WebView in a layout with `match_parent` for width and height (not `wrap_content`).
- Do not put the WebView inside a ScrollView.
- Sign in to Home Assistant once in the same WebView (cookies and storage stay).
- Intellect repairs a zoomed-out page and a page with no height by itself, but the settings above are the real cure.

## The back key closes the app

The back key goes up one level: a popup closes first, then a page goes to the page above it (room page, room list, Home), and on Home a second press leaves. Intellect gives every open window its own history step, so an app that does the usual `if (web.canGoBack()) web.goBack() else finish()` already closes one window per press. An app with no back handling at all closes at once: the page cannot catch the key, so add one of the two options below.

An app of your own closes when the back key is not given to the page. Let Intellect go one step back first
(close the camera or intercom, go to the page before), and close the app only when Intellect says it is at its start:

```kotlin
onBackPressedDispatcher.addCallback(this, object : OnBackPressedCallback(true) {
    override fun handleOnBackPressed() {
        web.evaluateJavascript(
            "(function(){try{return window.quintBack ? window.quintBack() : false}catch(e){return false}})()"
        ) { result ->
            if (result != "true") {
                // Intellect is at its start: close the app (press twice if you like)
                isEnabled = false
                onBackPressedDispatcher.onBackPressed()
            }
        }
    }
})
```

`window.quintBack()` answers `true` when it closed something or went back, and `false` when there is nothing left to close.
If you use the old `onBackPressed()` override, call the same JavaScript there.
