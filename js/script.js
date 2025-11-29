$(document).ready(function() {
    $("#contact div.left div.testimonials div.content ul.people li").on("click",function(){
        var $this= $(this);
        $("#contact div.left div.testimonials div.content ul.people li").removeClass("active")
        $this.addClass("active");
        let clicked_tab = $this.data("id");
        $("#contact div.left div.testimonials div.content div.item").removeClass("active")
        $(`#${clicked_tab}`).addClass("active")
    });
})