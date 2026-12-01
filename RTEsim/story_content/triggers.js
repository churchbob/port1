function ExecuteScript(strId)
{
  switch (strId)
  {
      case "6CpbBfInieR":
        Script1();
        break;
      case "5jAJowmja98":
        Script2();
        break;
      case "68DQKczUqJr":
        Script3();
        break;
      case "5ydQFggdKDJ":
        Script4();
        break;
      case "6cWWklT3bFE":
        Script5();
        break;
  }
}

window.InitExecuteScripts = function()
{
var player = GetPlayer();
var object = player.object;
var once = player.once;
var addToTimeline = player.addToTimeline;
var setVar = player.SetVar;
var getVar = player.GetVar;
var update = player.update;
var pointerX = player.pointerX;
var pointerY = player.pointerY;
var showPointer = player.showPointer;
var hidePointer = player.hidePointer;
var slideWidth = player.slideWidth;
var slideHeight = player.slideHeight;
var getKeyDown = player.getKeyDown;
var keydown = player.keydown;
var keyup = player.keyup;
};
