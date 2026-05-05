// interface 

// idea genarate

// interface media {
//     play():void
//     pause():void
//     stop():void
// }

// implements 

// class MusicPlayer implements media{
//      play() {
//         console.log("Music play")
//      }
//     pause() {
//         console.log("Music pause")
//     }
//     stop() {
//         console.log("music stop")
//     }
// }

// const music1 = new MusicPlayer();
// music1.play();



// abstraction // idea genarate
abstract class MediaPlayer {
  abstract play(): void;
  abstract pause(): void;
  abstract stop(): void;
}

//implementation
class RakibPlayer extends MediaPlayer {
  play() {
    console.log(`Playing music...`);
  }
  pause(): void {
    console.log("Music is paused !");
  }
  stop(): void {
    console.log("Music is stopped !");
  }
}

const rakibPlayer1 = new RakibPlayer(); //instance of class RakibPlayer
rakibPlayer1.pause();