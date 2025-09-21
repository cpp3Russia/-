
window.addEventListener('DOMContentLoaded', () => {
  getClick();
});

async function getClick(){
  let t= await axios({
    url:'#',
    method:'GET',
  }) 
  list.value = t.data.list;
  return list.value;
}
