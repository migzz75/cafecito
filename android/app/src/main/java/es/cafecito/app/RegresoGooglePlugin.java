package es.cafecito.app;

import android.content.ActivityNotFoundException;
import android.content.Intent;
import android.net.Uri;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;

@CapacitorPlugin(name = "RegresoGoogle")
public class RegresoGooglePlugin extends Plugin {
    private boolean esperando;
    private boolean salioAlNavegador;

    @PluginMethod
    public void abrir(PluginCall call) {
        String url = call.getString("url");
        Uri enlace = url == null ? null : Uri.parse(url);
        if (enlace == null || !"https".equals(enlace.getScheme()) || enlace.getHost() == null
                || enlace.getUserInfo() != null) {
            call.reject("El enlace de Google no es válido.");
            return;
        }
        getActivity().runOnUiThread(() -> {
            Intent navegador = new Intent(Intent.ACTION_VIEW, enlace).addCategory(Intent.CATEGORY_BROWSABLE);
            esperando = true;
            salioAlNavegador = false;
            try {
                getActivity().startActivity(navegador);
                call.resolve();
            } catch (ActivityNotFoundException e) {
                esperando = false;
                call.reject("No se encontró un navegador para abrir Google.");
            }
        });
    }

    @PluginMethod
    public void recoger(PluginCall call) {
        String url = ((MainActivity) getActivity()).recogerRegresoGoogle();
        JSObject resultado = new JSObject();
        if (url != null) resultado.put("url", url);
        call.resolve(resultado);
    }

    @Override
    protected void handleOnPause() {
        salioAlNavegador = esperando;
    }

    @Override
    protected void handleOnResume() {
        if (!salioAlNavegador) return;
        esperando = false;
        salioAlNavegador = false;
        notifyListeners("regreso", new JSObject(), true);
    }
}
