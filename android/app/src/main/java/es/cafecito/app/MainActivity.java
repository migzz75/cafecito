package es.cafecito.app;

import android.content.Intent;
import android.net.Uri;
import android.os.Bundle;
import com.getcapacitor.BridgeActivity;
import java.util.concurrent.atomic.AtomicReference;

public class MainActivity extends BridgeActivity {
    private final AtomicReference<String> regresoGoogle = new AtomicReference<>();

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        guardarRegresoGoogle(getIntent());
        registerPlugin(RegresoGooglePlugin.class);
        super.onCreate(savedInstanceState);
    }

    @Override
    protected void onNewIntent(Intent intent) {
        guardarRegresoGoogle(intent);
        super.onNewIntent(intent);
    }

    String recogerRegresoGoogle() {
        return regresoGoogle.getAndSet(null);
    }

    private void guardarRegresoGoogle(Intent intent) {
        if (intent == null || !Intent.ACTION_VIEW.equals(intent.getAction())) return;
        Uri enlace = intent.getData();
        if (enlace == null || !"es.cafecito.app".equals(enlace.getScheme())
                || !"login".equals(enlace.getEncodedAuthority())) return;
        String ruta = enlace.getPath();
        if (ruta == null || ruta.isEmpty() || "/".equals(ruta)) {
            regresoGoogle.set(enlace.toString());
        }
    }
}
