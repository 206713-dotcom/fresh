const token = "394456683242454297d629066d9ec07e";
const { hostname, search, hash } = window.location;

// Count public Fresh page loads. Classroom, homework and shared state
// links can contain private details in their URL parameters.
const privateRoute = search || /(?:^#(?:hw=|teach(?:$|[-/]))|(?:^#|[?&])(?:class|sync|card)=)/i.test(hash);
if (token && hostname === "gisfresh.me" && window.top === window && !privateRoute) {
  const beacon = document.createElement("script");
  beacon.type = "module";
  beacon.async = true;
  beacon.src = "https://static.cloudflareinsights.com/beacon.min.js";
  beacon.dataset.cfBeacon = JSON.stringify({ token, spa: false });
  document.head.append(beacon);
}
