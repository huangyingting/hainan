package com.hainan.trip;

import java.io.UnsupportedEncodingException;
import java.net.URI;
import java.net.URLDecoder;
import java.net.URLEncoder;
import java.util.ArrayList;
import java.util.Collections;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

/**
 * Pure-Java router that derives Android native app deep links from external web URLs.
 */
public final class ExternalAppRouter {
    public static final String PKG_CTRIP = "ctrip.android.view";
    public static final String PKG_AMAP = "com.autonavi.minimap";
    public static final String PKG_BAIDU_MAP = "com.baidu.BaiduMap";

    private static final Pattern CTRIP_HOTEL_PATH = Pattern.compile("/(?:hotels?|webapp/hotel/hoteldetail|html5/hotel/hoteldetail)/(\\d+)\\.html");
    private static final Pattern AMAP_PLACE_PATH = Pattern.compile("^/place/([A-Za-z0-9]+)(?:/|$)");
    private static final Pattern DIGITS_ONLY = Pattern.compile("^\\d+$");
    private static final Pattern ISO_DATE = Pattern.compile("^(\\d{4})-(\\d{2})-(\\d{2})$");
    private static final Pattern COMPACT_DATE = Pattern.compile("^\\d{8}$");

    private ExternalAppRouter() {}

    public static final class Candidate {
        public final String uri;
        public final String packageName;

        public Candidate(String uri, String packageName) {
            this.uri = uri;
            this.packageName = packageName;
        }
    }

    public static String preferredPackageForScheme(String scheme) {
        if (scheme == null) return null;
        String lower = scheme.toLowerCase(Locale.US);
        if ("baidumap".equals(lower)) return PKG_BAIDU_MAP;
        if ("amapuri".equals(lower) || "androidamap".equals(lower)) return PKG_AMAP;
        if ("ctrip".equals(lower)) return PKG_CTRIP;
        return null;
    }

    public static List<Candidate> buildCandidates(String rawUrl) {
        if (rawUrl == null || rawUrl.isEmpty()) return Collections.emptyList();
        URI uri;
        try {
            uri = URI.create(rawUrl.trim());
        } catch (IllegalArgumentException e) {
            return Collections.emptyList();
        }
        String scheme = uri.getScheme();
        String host = uri.getHost();
        if (scheme == null || host == null) return Collections.emptyList();
        String lowerScheme = scheme.toLowerCase(Locale.US);
        if (!"https".equals(lowerScheme) && !"http".equals(lowerScheme)) {
            return Collections.emptyList();
        }

        String lowerHost = host.toLowerCase(Locale.US);
        String path = uri.getPath() != null ? uri.getPath() : "";
        Map<String, String> query = parseQuery(uri.getRawQuery());
        List<Candidate> out = new ArrayList<>();

        // 1. Ctrip (*.ctrip.com)
        if ("ctrip.com".equals(lowerHost) || lowerHost.endsWith(".ctrip.com")) {
            String hotelId = extractCtripHotelId(path, query);
            if (hotelId != null) {
                StringBuilder sb = new StringBuilder("ctrip://wireless/InlandHotel?hotelId=")
                    .append(hotelId)
                    .append("&hotelDataType=1");
                String ci = normalizeDate(firstNonEmpty(query.get("checkin"), query.get("checkindate")));
                String co = normalizeDate(firstNonEmpty(query.get("checkout"), query.get("checkoutdate")));
                if (ci != null && co != null) {
                    sb.append("&checkInDate=").append(ci).append("&checkOutDate=").append(co);
                }
                out.add(new Candidate(sb.toString(), PKG_CTRIP));
            }
            out.add(new Candidate("ctrip://wireless/h5?url=" + encode(rawUrl) + "&type=2", PKG_CTRIP));
            return out;
        }

        // 2. Amap place detail (www.amap.com/place/<poiid>, ditu.amap.com/place/<poiid>)
        if ("www.amap.com".equals(lowerHost) || "ditu.amap.com".equals(lowerHost)) {
            Matcher m = AMAP_PLACE_PATH.matcher(path);
            if (m.find()) {
                out.add(new Candidate("amapuri://poi/detail?poiid=" + encode(m.group(1)), PKG_AMAP));
            }
            return out;
        }

        // 3. Amap URI API (uri.amap.com/navigation or /search)
        if ("uri.amap.com".equals(lowerHost)) {
            if ("/navigation".equals(path)) {
                String to = query.get("to");
                if (to != null && !to.isEmpty()) {
                    String[] parts = to.split(",", 3);
                    if (parts.length >= 2 && isNumber(parts[0]) && isNumber(parts[1])) {
                        String name = parts.length >= 3 && !parts[2].isEmpty() ? parts[2] : "目的地";
                        String navUri = "amapuri://route/plan/?sourceApplication=hainan_trip"
                            + "&dlat=" + encode(parts[1].trim())
                            + "&dlon=" + encode(parts[0].trim())
                            + "&dname=" + encode(name)
                            + "&dev=0&t=0";
                        out.add(new Candidate(navUri, PKG_AMAP));
                    }
                }
            } else if ("/search".equals(path)) {
                String kw = query.get("keyword");
                if (kw != null && !kw.isEmpty()) {
                    String searchUri = "androidamap://poi?sourceApplication=hainan_trip&keywords="
                        + encode(kw) + "&dev=0";
                    out.add(new Candidate(searchUri, PKG_AMAP));
                }
            }
            return out;
        }

        return out;
    }

    private static String extractCtripHotelId(String path, Map<String, String> query) {
        String qid = query.get("hotelid");
        if (qid != null && DIGITS_ONLY.matcher(qid).matches()) {
            return qid;
        }
        Matcher m = CTRIP_HOTEL_PATH.matcher(path);
        if (m.find()) {
            return m.group(1);
        }
        return null;
    }

    private static String normalizeDate(String raw) {
        if (raw == null || raw.isEmpty()) return null;
        String trimmed = raw.trim();
        Matcher iso = ISO_DATE.matcher(trimmed);
        if (iso.matches()) {
            return iso.group(1) + iso.group(2) + iso.group(3);
        }
        if (COMPACT_DATE.matcher(trimmed).matches()) {
            return trimmed;
        }
        return null;
    }

    private static String firstNonEmpty(String a, String b) {
        if (a != null && !a.isEmpty()) return a;
        if (b != null && !b.isEmpty()) return b;
        return null;
    }

    private static boolean isNumber(String s) {
        if (s == null || s.trim().isEmpty()) return false;
        try {
            Double.parseDouble(s.trim());
            return true;
        } catch (NumberFormatException e) {
            return false;
        }
    }

    private static Map<String, String> parseQuery(String rawQuery) {
        if (rawQuery == null || rawQuery.isEmpty()) return Collections.emptyMap();
        Map<String, String> map = new LinkedHashMap<>();
        for (String pair : rawQuery.split("&")) {
            if (pair.isEmpty()) continue;
            int eq = pair.indexOf('=');
            String k = eq >= 0 ? pair.substring(0, eq) : pair;
            String v = eq >= 0 ? pair.substring(eq + 1) : "";
            String decodedKey = decode(k).toLowerCase(Locale.US);
            if (!decodedKey.isEmpty() && !map.containsKey(decodedKey)) {
                map.put(decodedKey, decode(v));
            }
        }
        return map;
    }

    private static String decode(String s) {
        try {
            return URLDecoder.decode(s, "UTF-8");
        } catch (UnsupportedEncodingException | IllegalArgumentException e) {
            return s;
        }
    }

    private static String encode(String s) {
        try {
            return URLEncoder.encode(s, "UTF-8").replace("+", "%20");
        } catch (UnsupportedEncodingException e) {
            return s;
        }
    }
}
