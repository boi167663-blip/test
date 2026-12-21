
({
    onLoad() {
        const React = vendetta.common.React;
        const RN = vendetta.common.ReactNative;
        const metro = vendetta.metro;
        const patcher = vendetta.patcher;

        vendetta.logger?.log?.("[Momiji Pet] Starting plugin...");

        const BASE =
            "https://raw.githubusercontent.com/boi167663-blip/test/main/";

        const HTML = `
<!DOCTYPE html>
<html>
<head>
<meta name="viewport"
 content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no">
<style>
html, body {
    margin: 0;
    padding: 0;
    width: 100%;
    height: 100%;
    overflow: hidden;
    background: transparent;
}
canvas {
    display: block;
    width: 100%;
    height: 100%;
    background: transparent;
}
</style>
</head>
<body>
<script src="https://cdnjs.cloudflare.com/ajax/libs/pixi.js/7.4.3/pixi.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/pixi-spine@4.0.6/dist/pixi-spine.umd.js"></script>
<script>
(async function () {
    try {
        const app = new PIXI.Application({
            backgroundAlpha: 0,
            resizeTo: window,
            antialias: true
        });

        document.body.appendChild(app.view);

        const base = "${BASE}";
        const resource = await PIXI.Assets.load(
            base + "momiji_home.skel"
        );

        const SpineClass = PIXI.spine.Spine;
        const momiji = new SpineClass(resource.spineData);

        app.stage.addChild(momiji);

        function resize() {
            const bounds = momiji.getLocalBounds();
            const scale = Math.min(
                window.innerWidth / (bounds.width * 1.5),
                window.innerHeight / (bounds.height * 1.5)
            );

            momiji.scale.set(scale);
            momiji.x = window.innerWidth / 2;
            momiji.y = window.innerHeight * 0.95;
        }

        resize();
        window.addEventListener("resize", resize);

        const animations = momiji.spineData.animations;
        const idle = animations.find(a =>
            /idle|home|lobby|wait/i.test(a.name)
        ) || animations.find(a =>
            !/dev-pat/i.test(a.name)
        );

        if (idle) {
            momiji.state.setAnimation(0, idle.name, true);
        }

        window.ReactNativeWebView?.postMessage("Momiji rendered");
    } catch (error) {
        document.body.innerHTML =
            "<p style='color:white'>Momiji failed to load.</p>";

        window.ReactNativeWebView?.postMessage(
            "Momiji error: " + error.message
        );
    }
})();
</script>
</body>
</html>`;

        function findMessages() {
            let result = metro.findByFilePath(
                "modules/messages/native/Messages.tsx",
                true
            );

            if (!result) {
                result = metro.findByFilePath(
                    "modules/messages/native/MessagesRenderer.tsx",
                    true
                );
            }

            return result;
        }

        const WebView =
            metro.findByProps("WebView", "getWebViewProxy")?.WebView
            || metro.findByName("WebView")
            || metro.findByProps("WebView")?.WebView;

        const Messages = findMessages();

        vendetta.logger?.log?.(
            "[Momiji Pet] WebView found: " + !!WebView
        );

        vendetta.logger?.log?.(
            "[Momiji Pet] Messages module found: " + !!Messages
        );

        if (!WebView || !Messages) {
            vendetta.logger?.error?.(
                "[Momiji Pet] Could not find WebView or Messages."
            );
            return;
        }

        const target =
            typeof Messages.render === "function"
                ? Messages
                : Messages.type;

        if (!target || typeof target.render !== "function") {
            vendetta.logger?.error?.(
                "[Momiji Pet] Message renderer was not found."
            );
            return;
        }

        patcher.after(target, "render", (_, args, result) => {
            if (!result) return result;

            return React.createElement(
                RN.View,
                {
                    style: {
                        flex: 1,
                        position: "relative"
                    }
                },
                React.createElement(
                    WebView,
                    {
                        source: { html: HTML },
                        style: {
                            position: "absolute",
                            top: 0,
                            left: 0,
                            right: 0,
                            bottom: 0,
                            backgroundColor: "transparent"
                        },
                        scrollEnabled: false,
                        bounces: false,
                        javaScriptEnabled: true,
                        originWhitelist: ["*"],
                        pointerEvents: "none"
                    }
                ),
                result
            );
        });

        vendetta.logger?.log?.(
            "[Momiji Pet] Message renderer patched!"
        );
    },

    onUnload() {
        vendetta.logger?.log?.("[Momiji Pet] Unloaded.");
    }
})
