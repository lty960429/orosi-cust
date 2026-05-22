function make_funds_csv(kbn) {
    // 1:bank_preview, 2:bank
    var fundList = JSON.parse(sessionStorage.getItem('si_Siharai_list'));
    // var lbank_info = JSON.parse(sessionStorage.getItem('lbank_info'));
    // var si_names = [];
    // var si_tar_csvs = [];
    // for (var i = 0; i < si_tar_list.length; i++) {
    //     if (getDom(`chk_si_tar_list_${i}`).checked) {
    //         si_names.push(si_tar_list[i].si_name);
    //         var index = si_tar_csvs.findIndex(item => item.siharai_bi === si_tar_list[i].siharai_bi);
    //         if (index < 0) {
    //             var obj = {};
    //             obj.siharai_bi = si_tar_list[i].siharai_bi;
    //             obj.lbank_cd = lbank_info.lbank_cd;
    //             si_tar_csvs.push(obj);
    //         }
    //     }
    // }
    if (si_tar_list.length == 0) {
        alert("対象Dataはありません。");
        return;
    }


    getDom('pop-up_progress').checked = true;
    getDom("popuppage_progress").innerHTML = "LOADING...";

    var mem_info = JSON.parse(sessionStorage.getItem('mem_info'));
    var paraData = {
        action: 'make_funds_csv',
        user_id: mem_info.user_id,
        temp_id: mem_info.temp_id,
        fundList: fundList,
        kbn: kbn,
    }
    fetch(lambdaUrl, {method: "POST", body: JSON.stringify(paraData)})
        .then(response => response.text())
        .then(data => {
            getDom('pop-up_progress').checked = false;
            if (data === undefined || data == "Internal Server Error") {
                alert(`Data取得失敗(${get_datetime_jp_str()})`);
            } else {
                var res = JSON.parse(data);
                if (!res.isOnline) {
                    alert("再ログインしてください。");
                    gotologout();
                } else if (res.status_Code != 200) {
                    alert("csv出力失敗(" + get_datetime_jp_str() + ")");
                } else {
                    if (res.body && res.body.length > 0 && res.body[0].filename) {
                        var filename = res.body[0].filename;
                        file_down('get_funds_csv', filename, "");
                    } else {
                        getDom('pop-up_progress').checked = false;
                        alert("csv出力失敗(" + get_datetime_jp_str() + ")");
                    }

                }
            }
        })
}
