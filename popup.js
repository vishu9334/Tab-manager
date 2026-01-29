let tabsData = [];

document.addEventListener("DOMContentLoaded",()=>{
    chrome.tabs.query({}, tabs => {
        tabsData =tabs;
        renderTabs(tabs);
    });
    document.getElementById("search").addEventListener("input", e =>{
        const value = e.target.value.toLowerCase();
        const filtered = tabsData.filter(tabs =>
            tabs.title.toLowerCase().includes(value)||
            tabs.url.toLowerCase().includes(value)
        )
        renderTabs(filtered)
    });
    document.getElementById("closeSelected").onclick = closeSelectedTabs;
    document.getElementById("bookmarkSelected").onclick = bookmarkSelectedTabs;
    document.getElementById("selectAll").addEventListener("change", e => {
        const checked = e.target.checked;
        document.querySelectorAll(".tab-check").forEach(cb => {
            cb.checked = checked;
        })
    })

})
function renderTabs(tabs){
    const list  = document.getElementById("tabList");
    list.innerHTML = "";

    tabs.forEach(tabs =>{
        const li = document.createElement("li");

        li.innerHTML = `
        <input type="checkbox" class="tab-check" data-id="${tabs.id}">
        <span title="${tabs.url}">${tabs.title}</span>
        `;
        list.appendChild(li);
    })

    document.getElementById("selectAll").checked = false;
}

function getSelectedTabIds(){
    const checks = document.querySelectorAll(".tab-check:checked");
    return Array.from(checks).map(cb => Number(cb.dataset.id));
}
function closeSelectedTabs(){
    const ids = getSelectedTabIds();
    if(ids.length === 0) return alert("! Not any select tab..");
    chrome.tabs.remove(ids)
}

function bookmarkSelectedTabs(){
    const ids = getSelectedTabIds();
    const selectedTabs = tabsData.filter(tab => ids.includes(tab.id));

    if(selectedTabs.length === 0 ) return alert("! Not any select tab..");

    selectedTabs.forEach(tab =>{
        chrome.bookmarks.create({
            title: tab.title,
            url: tab.url
        })
    })
}