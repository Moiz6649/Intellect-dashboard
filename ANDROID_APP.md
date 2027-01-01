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

## Wall panel: what the app reports and which commands it takes

Home Assistant monitors every wall screen (Settings, Wall panels). For the Quinteca app the **native side** reports, so a frozen page cannot hide, and Home Assistant sends the app a fixed list of commands. Nothing of this needs a Google push service.

**Open Intellect with the panel name:** `https://<home-assistant>/intellect?panel=Kitchen&app=quinteca&pid=<stable id>`. The page stores the name, the app and the id. The id must stay the same as long as the app is installed (keep it in the app's own storage). A device without a panel name is not a wall panel and never reports.

**Heartbeat, every 60 seconds, from the app's foreground service** (signed in as the normal, non-admin Home Assistant user, with its access token):

```
POST /api/intellect/heartbeat          (Quint package: /api/quint/heartbeat)
{ "pid": "<id>", "name": "Kitchen", "app": "quinteca", "src": "native", "appver": "2.0.0",
  "vis": true,                         // Intellect is the app in front
  "battery": 87, "charging": true,     // optional
  "acks": ["<id of a command that was carried out>"] }
```

The answer is `{"ok": true, "name": "...", "cmds": [{"id": "...", "cmd": "wake", "args": {}}]}`. Carry out each command, then put its `id` into `acks` of the next heartbeat. A command the app does not take within 5 minutes is dropped. The web page sends its own heartbeat with `"src": "page"`; if the app is alive but the page stays silent for 2.5 minutes, Home Assistant shows "page frozen" and asks the app to reload it.

**The only commands** (never run anything else, never a free-text command):

| cmd | args | what the app does |
|---|---|---|
| `wake` | none | turn the screen on (wake lock / `setTurnScreenOn`) |
| `show` | none | bring the app and Intellect to the front |
| `reload` | none | reload the WebView |
| `restart` | none | restart the app |
| `brightness` | `{"level": 0-100}` | set the screen brightness of the app's window |
| `apply` | none | keep the screen on while powered, 30 minute screen timeout, stay connected, open Intellect |

Keep the connection after WiFi drops and Home Assistant restarts (reconnect by itself), start again after a reboot or power cut and after an update of the app, and reload the page if it crashes or freezes. Release builds must be signed and not debuggable; never commit the signing key.

**Not built here:** Android "dedicated device" mode (lock task mode, so the panel starts in Intellect and cannot be closed). It normally has to be set up as device owner on a factory-reset tablet, so panels already on a wall would have to be reset and set up again.
