package com.hainan.trip;

import org.junit.Test;

import java.util.List;

import static org.junit.Assert.assertEquals;
import static org.junit.Assert.assertNull;
import static org.junit.Assert.assertTrue;

public class ExternalAppRouterTest {
    @Test
    public void ctripHotelDetailWithDatesBuildsInlandHotelAndH5Fallback() {
        String url = "https://hotels.ctrip.com/hotels/detail/?hotelId=115832136&checkIn=2027-01-02&checkOut=2027-01-03";
        List<ExternalAppRouter.Candidate> list = ExternalAppRouter.buildCandidates(url);
        assertEquals(2, list.size());
        assertEquals(
            "ctrip://wireless/InlandHotel?hotelId=115832136&hotelDataType=1&checkInDate=20270102&checkOutDate=20270103",
            list.get(0).uri
        );
        assertEquals(ExternalAppRouter.PKG_CTRIP, list.get(0).packageName);
        assertTrue(list.get(1).uri.startsWith("ctrip://wireless/h5?url="));
        assertTrue(list.get(1).uri.endsWith("&type=2"));
    }

    @Test
    public void ctripHotelHtmlPathWithoutDatesExtractsHotelId() {
        String url = "https://hotels.ctrip.com/hotels/129922652.html";
        List<ExternalAppRouter.Candidate> list = ExternalAppRouter.buildCandidates(url);
        assertEquals(2, list.size());
        assertEquals("ctrip://wireless/InlandHotel?hotelId=129922652&hotelDataType=1", list.get(0).uri);
        assertEquals(ExternalAppRouter.PKG_CTRIP, list.get(0).packageName);
    }

    @Test
    public void ctripActivityUrlUsesInAppH5Scheme() {
        String url = "https://huodong.ctrip.com/ottd-activity/dest/t14993748.html";
        List<ExternalAppRouter.Candidate> list = ExternalAppRouter.buildCandidates(url);
        assertEquals(1, list.size());
        assertEquals(
            "ctrip://wireless/h5?url=https%3A%2F%2Fhuodong.ctrip.com%2Fottd-activity%2Fdest%2Ft14993748.html&type=2",
            list.get(0).uri
        );
        assertEquals(ExternalAppRouter.PKG_CTRIP, list.get(0).packageName);
    }

    @Test
    public void amapPlaceLinksBuildPoiDetailDeepLink() {
        List<ExternalAppRouter.Candidate> www = ExternalAppRouter.buildCandidates("https://www.amap.com/place/B038300GWH");
        assertEquals(1, www.size());
        assertEquals("amapuri://poi/detail?poiid=B038300GWH", www.get(0).uri);
        assertEquals(ExternalAppRouter.PKG_AMAP, www.get(0).packageName);

        List<ExternalAppRouter.Candidate> ditu = ExternalAppRouter.buildCandidates("https://ditu.amap.com/place/B0FFG9V7XO");
        assertEquals(1, ditu.size());
        assertEquals("amapuri://poi/detail?poiid=B0FFG9V7XO", ditu.get(0).uri);
    }

    @Test
    public void amapUriLinksBuildRouteAndSearchDeepLinks() {
        List<ExternalAppRouter.Candidate> nav = ExternalAppRouter.buildCandidates(
            "https://uri.amap.com/navigation?to=113.244075,23.193625,%E7%99%BD%E4%BA%91%E7%AB%99&mode=car&coordinate=gaode"
        );
        assertEquals(1, nav.size());
        assertTrue(nav.get(0).uri.startsWith("amapuri://route/plan/?sourceApplication=hainan_trip&dlat=23.193625&dlon=113.244075"));
        assertEquals(ExternalAppRouter.PKG_AMAP, nav.get(0).packageName);

        List<ExternalAppRouter.Candidate> search = ExternalAppRouter.buildCandidates(
            "https://uri.amap.com/search?keyword=%E5%81%9C%E8%BD%A6%E5%9C%BA&city=%E5%B9%BF%E5%B7%9E"
        );
        assertEquals(1, search.size());
        assertTrue(search.get(0).uri.startsWith("androidamap://poi?sourceApplication=hainan_trip&keywords="));
    }

    @Test
    public void genericWebAndUnsafeSchemesReturnNoCustomCandidates() {
        assertTrue(ExternalAppRouter.buildCandidates("https://post.smzdm.com/p/aggm76m6/").isEmpty());
        assertTrue(ExternalAppRouter.buildCandidates("javascript:alert(1)").isEmpty());
        assertTrue(ExternalAppRouter.buildCandidates("file:///etc/passwd").isEmpty());
        assertEquals(ExternalAppRouter.PKG_BAIDU_MAP, ExternalAppRouter.preferredPackageForScheme("baidumap"));
        assertEquals(ExternalAppRouter.PKG_AMAP, ExternalAppRouter.preferredPackageForScheme("amapuri"));
        assertEquals(ExternalAppRouter.PKG_CTRIP, ExternalAppRouter.preferredPackageForScheme("ctrip"));
        assertNull(ExternalAppRouter.preferredPackageForScheme("https"));
    }
}
