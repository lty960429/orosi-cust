var dropbox, fileUpload;
var selectedFile = null;

// "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet, application/vnd.ms-excel";
// ".xlsx";
var target_file_type = "text/csv";
var target_file_exp = ".csv";

function init_dropbox(file_type, file_exp) {
    target_file_type = file_type;
    target_file_exp = file_exp;

    dropbox = getDom("dropbox");
    dropbox.addEventListener("dragenter", dragenter, false);
    dropbox.addEventListener("dragover", dragover, false);
    dropbox.addEventListener("dragleave", dragleave, false);
    dropbox.addEventListener("drop", drop, false);

    fileUpload = getDom("fileUpload");
    fileUpload.addEventListener("change", updateName, false)

    getDom('removeFile').addEventListener('click', function() {
        // 清除文件输入并隐藏#removeFile按钮
        getDom('fileUpload').value = '';
        this.style.display = 'none'; // 隐藏删除按钮
        getDom('selectedFile').innerText = ''; // 清除文件名显示
        selectedFile = null; // 重置 selectedFile 为 null
    
        // 如果需要，也可以恢复#dropbox的初始样式
        var dropbox = getDom('dropbox');
        dropbox.style = '';
        // 根据需要添加或删除任何类
    });
    
}

// 目标进入drop区域
function dragenter(e) {
    e.stopPropagation();
    e.preventDefault();
    dropbox.style.background = '#414141'
}

// 目标位于drop区域上方
function dragover(e) {
    e.stopPropagation();
    e.preventDefault();
}

// 目标离开drop区域
function dragleave(e) {
    e.stopPropagation();
    e.preventDefault();
    dropbox.style.background = '#fff';
}

//简单的函数来检查文件扩展名是否为.csv
function isValidFile(file) {
    return file.type === target_file_type || file.name.endsWith(target_file_exp);
}


// 目标在drop区域被释放/放置（松开鼠标）
function drop(e) {
    e.stopPropagation();
    e.preventDefault();
    dropbox.style.background = '#fbfbfb';

    var dt = e.dataTransfer;
    var files = dt.files;

    if (files.length > 0 && isValidFile(files[0])) {
        selectedFile = files[0];
        document.getElementById('selectedFile').innerText = files[0].name;
        document.getElementById('fileUpload').files = files;
        document.getElementById('removeFile').style.display = 'inline';
    } else {
        showErrorTip("指定されたCSVファイルをUploadしてください。");
        selectedFile = null;
    }
}

function updateName() {
    var file = this.files[0];
    if (file && isValidFile(file)) {
        selectedFile = file;
        document.getElementById('selectedFile').innerText = file.name;
        document.getElementById('removeFile').style.display = 'inline';

    } else {
        showErrorTip("指定されたCSVファイルをUploadしてください。");
        selectedFile = null;
    }
}

// 显示错误提示的函数
function showErrorTip(message) {
    var tipNote = document.getElementById('tipNote');
    tipNote.innerHTML = `<div class="font-pink f2 fw-b">${message}<br/>3秒後戻る</div>`;
    
    setTimeout(function() {
        tipNote.innerHTML = 'ここにCSVファイルをクリック<br/>またはドラッグ＆ドロップして選択してください。';
    }, 3000);
}

// 点击上传文件后的方法
function readFile() {
    handleFiles(this.files);
}

function startImport(file_kbn) {
    alert("ファイルフォーマット整備待ち、機能未完成");
    return;

    var elements = document.getElementById('fileUpload')
    if (elements && elements.files) {
        if (elements.files.length > 0) {
            if(["1"].includes(file_kbn)) {
                // タイトル行をチェックする
                var reader = new FileReader();
                reader.onload = function(e) {
                    var contents = e.target.result;
                    var lines = contents.split('\n').map(line => line.trim());
                    if(lines[0].replace(/"/g, "")==iteminfo_csv_title.replace(/"/g, "")) {
                        if(!lines[1] || lines[1]=="") {
                            alert("CSVDataに商品行はありません。");
                            return;
                        } else {
                            var item_cnt = 0;
                            for(var i = 1; i < lines.length; i++) {
                                if(lines[i].indexOf('4500100100101')>=0 || 
                                    lines[i].indexOf('4500100100102')>=0 ||
                                    lines[i]=='') {
                                    continue;
                                } else {
                                    item_cnt++;
                                }
                            }

                            if(item_cnt == 0) {
                                alert("CSVDataに商品行はありません。");
                                return;
                            } else {
                                handleFiles(file_kbn, elements.files);
                            }
                        }
                        
                    } else {
                        alert("CSVフォーマットが不正のため、登録できません。");
                        return;
                    }
                };
                reader.readAsText(elements.files[0]);
            } 
            else if(["2"].includes(file_kbn)) {
                handleFiles(file_kbn, elements.files);
            }
        } else {
            alert("取込対象ファイルを選択してください。");
        }


        
    }
}

function showUploading(bVisible) {
    var ele = document.getElementById('loading');
    ele && (ele.style.display = bVisible ? 'flex' : 'none')
}

function handleFiles(file_kbn, files) {
    showUploading(true)

    // try to send.
    var mem_info = sessionStorage.getItem('mem_info');
    let apiurl = "";
    if(envKbn=="prod") {
        apiurl = "https://g3hmi4yoiuupqvt5hfv5cni37u0ekeyc.lambda-url.ap-northeast-1.on.aws/";
    } else {
        apiurl = "https://7yk42frx34l2uq6efyvlmn7zxa0opstr.lambda-url.ap-northeast-1.on.aws/";
    }

    var data = new FormData();
    data.append("filekbn", file_kbn);
    data.append("filename", files[0]);
    data.append("name", files[0].name)
    data.append("mem_info", mem_info);

    $.ajax({
        url: apiurl + "?user_id=" + JSON.parse(mem_info).user_id,
        type: 'POST',
        data: data,
        cache: false,
        processData: false,
        contentType: false,
        success: (data, status, xhr) => {
            console.log("jquery success");
            // console.log(data);
            // console.log(status);
            // console.log(xhr);

            // showUploadTips("取込が正常に完了しました。")
            document.getElementById('selectedFile').innerText = "";
            document.getElementById('fileUpload').value = "";
            document.getElementById('removeFile').style.display = 'none';

            // 商品CSV取込 CSV一覧
            // importCSVList_search();
            
            // 商品MasterCSV確認画面へ遷移
            // document.getElementById('productCSVArea').style.display = 'none';
            // document.getElementById('productKari').style.display = 'block';

        },
        error: (xhr, status, err) => {
            console.log("jquery error");
            // console.log(xhr);
            // console.log(status);
            // console.log(err);

            alert("取込時にエラーが発生しました。CSV項目の過不足をご確認ください。");

        },
        complete: (xhr, status) => {
            // console.log("jquery complete");
            // console.log(xhr);
            // console.log(status);

            hideLoading();
        }
    });
}

function showUploadTips(msg) {
    var ele = document.getElementById('uploadResult');
    if (ele) {
        ele.innerText = msg;
    }
}

function hideLoading() {
    setTimeout(() => {
        showUploading(false)
    }, 1000);
}

// CSV一覧に戻る
function gotoCsvList() {
    document.getElementById('productCSVArea').style.display = '';
    document.getElementById('productKari').style.display = 'none';
}

