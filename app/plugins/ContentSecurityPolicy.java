package plugins;

import play.PlayPlugin;
import play.mvc.Http.Request;
import play.mvc.Http.Response;

public class ContentSecurityPolicy extends PlayPlugin {

    private static final String POLICY = "default-src 'none'; "
            + "script-src 'self'; style-src 'self'; img-src 'self'; font-src 'self'; "
            + "base-uri 'none'; form-action 'self'; frame-ancestors 'none'";

    @Override
    public boolean rawInvocation(Request request, Response response) {
        response.setHeader("Content-Security-Policy", POLICY);
        return false;
    }
}
