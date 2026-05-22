function open_Siharai_pop(kbn) {
    document.getElementById('pop-up').checked = true;
    document.getElementById("popuppage").innerHTML = `
  <div class="pageTitle">一括支払用Data<span class="font-pink">${kbn == 1 ? "(銀行振込)" : "(AliPay)"}</span></div>
  <div class="messageNote margin-t10">
      <div class="NoteList">
          <i class='bx bx-error-circle'></i>
          銀行振込用のCSVDataを一括出力できます。「出力する」ボタンを押下すると、【未支払】状態から【支払済】に自動変更されます。
          CSVDataの確認だけを行う場合は、【Preview】ボタンをご利用ください。
      </div>
  </div>
  <div class="flexLayout align-center just-between margin-b10" 
    style="width:100%;">
      <button class="delete btn btn100" onclick="get_si_tar_list(${kbn});">Preview</button>
      <div class="f2 t-right">
      選択件数：<span class="fw-b f3" id="total_cnt">0</span>件｜合計金額：<span class="fw-b f3" id="total_kin">0</span>円
      </div>
  </div>
  <table style="width:100%;">
      <thead>
          <tr>
          <th style="width: 80px;">
          <div class="flex align-center just-center">
              <label><input type="checkbox" id="chk_si_tar_list_top" onclick="click_si_tar_list_top();" checked> 選択</label>
          </div>
          </th>
          <th style="width: 200px;">支払予定日/出金口座</th>
          <th>支払詳細</th>
          <th style="width: 150px;">支払金額</th>
          </tr>
      </thead>
      <tbody id="si_tar_list"></tbody>
  </table>
  <div class="buttonGroup">
      <button class="cancelButton" id="cancelButton" onclick="getDom('pop-up').checked=false;">キャンセル</button>
      <button class="confirmButton" id="confirmButton" onclick="get_si_tar_list(${kbn + 1});">出力する</button>
  </div>
  `;
    var top_si_list;
    var si_tar_list = [];

        top_si_list =JSON.parse(sessionStorage.getItem('anken_hi_list'));
        for (var i = 0; i < top_si_list.length; i++) {
            //保留状态为未支付，金额>0的数据
            if (top_si_list[i].siharai_status == "01") {
                if ([1, 2].includes(kbn) && Number(top_si_list[i].siharai_kin_zk) > 0) {
                    top_si_list[i].siire_siharai_kigen=top_si_list[i].siharai_bi;
                    top_si_list[i].siire_name=top_si_list[i].si_name;
                    top_si_list[i].siire_seikyusyo_kin_zk=top_si_list[i].siharai_kin_zk;
                    si_tar_list.push(top_si_list[i]);
                }
            }
        }

    sessionStorage.setItem('si_Siharai_list', JSON.stringify(si_tar_list));
    var lbank_info = JSON.parse(sessionStorage.getItem('lbank_info'));
    html = ``;
    for (var i = 0; i < si_tar_list.length; i++) {
        html += `
      <tr>
          <td class="t-center">
              <input type="checkbox" id="chk_si_tar_list_${i}" 
              ${si_tar_list[i].bank_info_ok == "1" ? " checked " : " inert "}
              onchange="si_tar_select_changed();">
          </td>
          <td>
              <div class="fw-b">${si_tar_list[i].siharai_bi}</div>
              <div class="f1">${lbank_info.lbank_name} (${lbank_info.lkoza_no})</div>
          </td>
          <td>
              <div class="fw-b">${si_tar_list[i].si_name}</div>
              <div class="f1">${si_tar_list[i].bank_info_ok == "1" ?
            "振込先：" + si_tar_list[i].bank_name + " " + si_tar_list[i].branch_name + " " + si_tar_list[i].koza_no + " " + si_tar_list[i].koza_meigi :
            '<span class="f-red">振込先情報不備</sapn>'}</div>
          </td>
          <td> 
          <div class="f2 fw-b t-right">￥${Number(si_tar_list[i].siharai_kin_zk).toLocaleString()}円</div></td>
      </tr>
      `;
    }
    getDom("si_tar_list").innerHTML = html;
    si_Siharai_select_changed();
}
