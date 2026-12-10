let tvVideo = null;

function initPresenter(){
  tvVideo=document.querySelector('video')||document.getElementById('tvVideo');
}

function speakOrivoclass(text){
  initPresenter();
  if(tvVideo)tvVideo.pause();

  let presenter=document.getElementById('presenter');
  if(!presenter){
    presenter=document.createElement('img');
    presenter.id='presenter';
    presenter.src='mtaani_presenter.jpg';
    presenter.style.cssText='display:block;position:fixed;top:0;left:0;width:100%;height:100%;object-fit:cover;z-index:9999;background:black';
    document.body.appendChild(presenter);
  }else{
    presenter.style.display='block';
  }

  const utter=new SpeechSynthesisUtterance(text);
  utter.lang='en-US';
  utter.rate=0.9;
  utter.onend=function(){
    presenter.style.display='none';
    if(tvVideo)tvVideo.play();
  };
  speechSynthesis.speak(utter);
}
