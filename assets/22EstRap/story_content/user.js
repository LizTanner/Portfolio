function ExecuteScript(strId)
{
  switch (strId)
  {
      case "6d92AY2BnUf":
        Script1();
        break;
  }
}

function Script1()
{
  // make Storyline listen for BranchTrack events
window.addEventListener('message', function(message) {
    data = JSON.parse(message.data);
    // check message type
    if (data.type=='branchtrack:player:finish') {
   
             // set our custom variable to "finished"
              var player = GetPlayer();
                    player.SetVar("BranchTrackStatus", "finished");
                    player.SetVar("BranchTrackScore", data.details.scene.score);
    }

});
}

