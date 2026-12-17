import React, { forwardRef, memo, useCallback, useImperativeHandle, useRef, useState } from 'react';
import { StyleSheet } from 'react-native';
import { WebView } from 'react-native-webview';

/*
 * Interactive OpenStreetMap map (Leaflet in a WebView) for "Choose on map".
 *
 * The screen draws the pin in the middle; this map reports its centre:
 *   onMoveStart()            – the customer started panning / zooming
 *   onCenterChange({ latitude, longitude }) – the map stopped (also once at start)
 *   onLoadError()            – Leaflet / the page could not load (offline)
 * ref.moveTo(latitude, longitude, zoom?) moves the map (e.g. to the GPS position).
 *
 * Leaflet is loaded from a pinned CDN version with Subresource Integrity, so
 * a changed file is refused. Tiles: tile.openstreetmap.org – fine for light
 * use; a production app with many users should switch the tile URL to a
 * tile provider (see the OSM tile usage policy).
 */
const LEAFLET = {
  css: 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css',
  cssIntegrity: 'sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY=',
  js: 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js',
  jsIntegrity: 'sha256-20nQCchB9co0qIjJZRGuk2/Z9VM+kNiyxNV1lvTlZBo=',
};
const TILE_URL = 'https://tile.openstreetmap.org/{z}/{x}/{y}.png';
// Identifies the app to the tile server (OSM asks for a valid Referer).
const BASE_URL = 'https://vmgtransport.com.my/';
const PIN_ZOOM = 17;

const buildHtml = ({ latitude, longitude, zoom }) => `<!DOCTYPE html>
<html><head>
<meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no">
<link rel="stylesheet" href="${LEAFLET.css}" integrity="${LEAFLET.cssIntegrity}" crossorigin="">
<script src="${LEAFLET.js}" integrity="${LEAFLET.jsIntegrity}" crossorigin=""></script>
<style>html,body,#map{margin:0;padding:0;height:100%;width:100%;}</style>
</head><body><div id="map"></div><script>
  var post = function (message) { window.ReactNativeWebView.postMessage(JSON.stringify(message)); };
  if (!window.L) {
    post({ type: 'error' });
  } else {
    var map = L.map('map', { zoomControl: false }).setView([${latitude}, ${longitude}], ${zoom});
    L.tileLayer('${TILE_URL}', { maxZoom: 19, attribution: '&copy; OpenStreetMap contributors' }).addTo(map);
    map.attributionControl.setPrefix(false);
    var sendCenter = function () {
      var c = map.getCenter();
      post({ type: 'center', latitude: c.lat, longitude: c.lng });
    };
    map.on('movestart', function () { post({ type: 'moving' }); });
    map.on('moveend', sendCenter);
    window.setCenter = function (lat, lng, z) { map.setView([lat, lng], z || map.getZoom()); };
    sendCenter();
  }
</script></body></html>`;

/**
 * @param {{latitude: number, longitude: number}} initialCenter
 * @param {number}   initialZoom
 * @param {Function} onMoveStart
 * @param {Function} onCenterChange
 * @param {Function} onLoadError
 */
const MapPicker = forwardRef(
  ({ initialCenter, initialZoom = PIN_ZOOM, onMoveStart, onCenterChange, onLoadError, style }, ref) => {
    const webView = useRef(null);

    // Built once: later prop changes must not reload the page (the map would jump back).
    const [source] = useState(() => ({
      html: buildHtml({
        latitude: Number(initialCenter.latitude),
        longitude: Number(initialCenter.longitude),
        zoom: Number(initialZoom),
      }),
      baseUrl: BASE_URL,
    }));

    useImperativeHandle(ref, () => ({
      moveTo: (latitude, longitude, zoom = PIN_ZOOM) =>
        webView.current?.injectJavaScript(
          `window.setCenter && window.setCenter(${Number(latitude)}, ${Number(longitude)}, ${Number(zoom)}); true;`,
        ),
    }));

    const onMessage = useCallback(
      event => {
        let message;
        try {
          message = JSON.parse(event.nativeEvent.data);
        } catch {
          return;
        }
        if (message.type === 'moving') {
          onMoveStart?.();
        } else if (message.type === 'center') {
          onCenterChange?.({ latitude: message.latitude, longitude: message.longitude });
        } else if (message.type === 'error') {
          onLoadError?.();
        }
      },
      [onCenterChange, onLoadError, onMoveStart],
    );

    // Stay on the map page (no links open inside the map).
    const onShouldStartLoadWithRequest = useCallback(
      request => request.url === BASE_URL || request.url.startsWith('about:'),
      [],
    );

    return (
      <WebView
        ref={webView}
        style={[styles.map, style]}
        source={source}
        originWhitelist={['https://*', 'about:*']}
        onMessage={onMessage}
        onError={onLoadError}
        onShouldStartLoadWithRequest={onShouldStartLoadWithRequest}
        setSupportMultipleWindows={false}
        javaScriptEnabled
        domStorageEnabled={false}
        bounces={false}
        overScrollMode="never"
      />
    );
  },
);

const styles = StyleSheet.create({
  map: {
    flex: 1,
  },
});

export default memo(MapPicker);
