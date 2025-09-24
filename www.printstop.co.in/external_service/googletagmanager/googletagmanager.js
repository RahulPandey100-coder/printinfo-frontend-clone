function track_googletagmanager(data) {
    dataLayer.push({
        ecommerce: null
    });
    $.each(data, function(i, v) {
        dataLayer.push(v);
    });
    return true;
}