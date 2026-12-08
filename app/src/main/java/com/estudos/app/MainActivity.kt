package com.estudos.app

import android.app.Activity
import android.content.Intent
import android.net.Uri
import android.os.Bundle
import android.webkit.*

// Troque pelo endereço do seu GitHub Pages
const val SITE = "https://SEU_USUARIO.github.io/SEU_REPOSITORIO/"

class MainActivity : Activity() {
    private lateinit var web: WebView
    private var files: ValueCallback<Array<Uri>>? = null

    override fun onCreate(state: Bundle?) {
        super.onCreate(state)
        web = WebView(this)
        web.fitsSystemWindows = true
        setContentView(web)
        web.settings.javaScriptEnabled = true
        web.settings.domStorageEnabled = true
        web.settings.setSupportMultipleWindows(false)
        web.webViewClient = object : WebViewClient() {
            override fun shouldOverrideUrlLoading(v: WebView, r: WebResourceRequest): Boolean {
                if (r.url.toString().startsWith(SITE)) return false
                runCatching { startActivity(Intent(Intent.ACTION_VIEW, r.url)) }
                return true
            }
        }
        web.webChromeClient = object : WebChromeClient() {
            override fun onShowFileChooser(v: WebView, cb: ValueCallback<Array<Uri>>, p: FileChooserParams): Boolean {
                files?.onReceiveValue(null)
                files = cb
                startActivityForResult(p.createIntent(), 1)
                return true
            }
        }
        web.loadUrl(SITE)
    }

    override fun onActivityResult(code: Int, result: Int, data: Intent?) {
        super.onActivityResult(code, result, data)
        if (code == 1) {
            files?.onReceiveValue(WebChromeClient.FileChooserParams.parseResult(result, data))
            files = null
        }
    }

    @Deprecated("Deprecated in Java")
    override fun onBackPressed() {
        web.evaluateJavascript("if(V[0]!=='home'){go(V[0]==='t'?'c':'home',V[0]==='t'?get(V[1]).parent:undefined);true}else false") {
            if (it != "true") finish()
        }
    }
}
