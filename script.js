document.getElementById("btn").addEventListener("click", function() {
  var url = document.getElementById("videoUrl").value.trim();
  var videoId = "";

  if (url.includes("v=")) {
    videoId = url.split("v=")[1].split("&")[0];
  } else if (url.includes("youtu.be/")) {
    videoId = url.split("youtu.be/")[1];
  }

  if (videoId) {
    var imgUrls = [
      "https://img.youtube.com/vi/" + videoId + "/maxresdefault.jpg",
      "https://img.youtube.com/vi/" + videoId + "/hqdefault.jpg",
      "https://img.youtube.com/vi/" + videoId + "/sddefault.jpg"
    ];

    var imgTag = "<img src='" + imgUrls[0] + "' id='thumbImg' style='width:100%; max-width:500px;'><br><br>" +
                 "<a href='" + imgUrls[0] + "' target='_blank'>Download Thumbnail</a>";

    document.getElementById("result").innerHTML = imgTag;

    document.getElementById("thumbImg").onerror = function() {
      this.src = imgUrls[1];
      document.querySelector("#result a").href = imgUrls[1];
      this.onerror = function() {
        this.src = imgUrls[2];
        document.querySelector("#result a").href = imgUrls[2];
      }
    }

  } else {
    document.getElementById("result").innerHTML = "Invalid URL";
  }
});
