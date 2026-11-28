export type PosterTrackId =
  | "which-one-taking-home"
  | "premium-taste-starts-here"
  | "raise-your-spirit-whiskey"
  | "vodka-rum-range"
  | "grand-opening-rollout-carousel"
  | "happy-4th-of-july-poster"
  | "every-bottle-story-july4"
  | "free-tequila-tasting"
  | "loyalty-one-more-stamp"
  | "pour-up-get-rewarded"
  | "birth-month-drink-carousel"
  | "austin-capitol-fireworks"
  | "highway-billboard-concept"
  | "proposal-meme-she-said-yes"
  | "payday-meme-1201am"
  | "tag-that-friend-meme"
  | "complete-this-sentence"
  | "whats-your-pick-poll"
  | "quiz-oldest-beverage";

export interface PosterTrackMeta {
  id: PosterTrackId;
  title: string;
  artist: string;
  vibe: string;
  previewUrl: string;
  artwork: string;
}

export const POSTER_TRACKS: Record<PosterTrackId, PosterTrackMeta> = {
  "which-one-taking-home": {
    id: "which-one-taking-home",
    title: "Smooth Operator",
    artist: "Sade",
    vibe: "Top-Shelf Luxury",
    previewUrl:
      "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/c6/db/56/c6db5666-4464-a6e5-d6e8-8d481b926e70/mzaf_17727462257578713488.plus.aac.p.m4a",
    artwork:
      "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/5f/ad/2a/5fad2aca-d998-701d-7b27-c074339d5fd0/886972262628.jpg/100x100bb.jpg",
  },
  "premium-taste-starts-here": {
    id: "premium-taste-starts-here",
    title: "Du long de la mer jolie",
    artist: "Yann Falquet",
    vibe: "Refined Acoustic",
    previewUrl:
      "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview116/v4/e3/46/c7/e346c7c2-08bf-77e7-b438-5641836097b7/mzaf_705631258032816318.plus.aac.p.m4a",
    artwork:
      "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/a4/8b/9b/a48b9bfa-e0a3-6a63-186a-acdab3a57cef/197190908992.jpg/100x100bb.jpg",
  },
  "raise-your-spirit-whiskey": {
    id: "raise-your-spirit-whiskey",
    title: "Tennessee Whiskey",
    artist: "Chris Stapleton",
    vibe: "Bourbon Soul",
    previewUrl:
      "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/76/b3/e0/76b3e0d2-54e7-cf85-5acd-7e80842965b8/mzaf_15197962862081974235.plus.aac.p.m4a",
    artwork:
      "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/e2/4b/60/e24b6016-8278-bb18-cf5d-d44bf68371da/00602547223838.rgb.jpg/100x100bb.jpg",
  },
  "vodka-rum-range": {
    id: "vodka-rum-range",
    title: "Water",
    artist: "Tyla",
    vibe: "Afro-Pop Summer",
    previewUrl:
      "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/9a/62/e6/9a62e688-9080-feed-2411-cc793c4545cf/mzaf_4449175929344535361.plus.aac.p.m4a",
    artwork:
      "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/1e/c9/5b/1ec95bbc-a56f-cbef-070c-ddec9f4fdd3c/196871296205.jpg/100x100bb.jpg",
  },
  "grand-opening-rollout-carousel": {
    id: "grand-opening-rollout-carousel",
    title: "One More Time",
    artist: "Daft Punk",
    vibe: "Grand Opening Anthem",
    previewUrl:
      "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/5d/93/d8/5d93d83f-ad1e-da4d-1d79-9937bdff24ec/mzaf_14396932211949300852.plus.aac.p.m4a",
    artwork:
      "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/fd/4a/77/fd4a77db-0ebc-d043-41a2-f32fa1bb0fb4/dj.qrikkdwj.jpg/100x100bb.jpg",
  },
  "happy-4th-of-july-poster": {
    id: "happy-4th-of-july-poster",
    title: "Paint the Sky (feat. Eline Esmee)",
    artist: "Mark Sixma",
    vibe: "July 4th Fireworks",
    previewUrl:
      "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/58/fb/61/58fb61cc-0e43-4f0c-5975-960a3f27b950/mzaf_4712687774144386251.plus.aac.p.m4a",
    artwork:
      "https://is1-ssl.mzstatic.com/image/thumb/Music123/v4/27/eb/3f/27eb3f55-7ce4-88f9-561e-5bbd94445d1f/dj.tttqpfyr.jpg/100x100bb.jpg",
  },
  "every-bottle-story-july4": {
    id: "every-bottle-story-july4",
    title: "Long Time",
    artist: "Otis McDonald",
    vibe: "Storytelling Groove",
    previewUrl:
      "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview116/v4/74/9c/2a/749c2a43-2a3d-c563-79da-223b79183dc7/mzaf_5893237344681771035.plus.aac.p.m4a",
    artwork:
      "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/c1/e4/4b/c1e44b77-ce1e-7ad1-dfef-2950cbffaaec/artwork.jpg/100x100bb.jpg",
  },
  "free-tequila-tasting": {
    id: "free-tequila-tasting",
    title: "Happier",
    artist: "Marshmello & Bastille",
    vibe: "Tequila Tasting Feel-Good",
    previewUrl:
      "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/fb/3f/e6/fb3fe69b-1f83-dae3-ad86-34b73a50e86c/mzaf_12086156071273718688.plus.aac.p.m4a",
    artwork:
      "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/e5/61/69/e561696f-40c5-19c1-ec6d-5b2dfaa919f2/21.jpg/100x100bb.jpg",
  },
  "loyalty-one-more-stamp": {
    id: "loyalty-one-more-stamp",
    title: "STAY",
    artist: "The Kid LAROI & Justin Bieber",
    vibe: "Loyalty Hook",
    previewUrl:
      "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/d7/4a/84/d74a84d5-9afa-761e-b632-baab55c2a23b/mzaf_11865500880477235553.plus.aac.p.m4a",
    artwork:
      "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/89/59/6a/89596ab9-fa3c-8d08-4d95-a6450fa2013c/886449400515.jpg/100x100bb.jpg",
  },
  "pour-up-get-rewarded": {
    id: "pour-up-get-rewarded",
    title: "No More Faith",
    artist: "Tokay",
    vibe: "Moody Electronic",
    previewUrl:
      "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview122/v4/3d/c2/38/3dc238cf-db64-d148-fe3f-c88fc6ce3b10/mzaf_2311642884774251543.plus.aac.p.m4a",
    artwork:
      "https://is1-ssl.mzstatic.com/image/thumb/Music112/v4/e8/b9/13/e8b91373-445b-69ad-d925-fba5cc5d1be6/195729596405_cover.jpg/100x100bb.jpg",
  },
  "birth-month-drink-carousel": {
    id: "birth-month-drink-carousel",
    title: "Espresso",
    artist: "Sabrina Carpenter",
    vibe: "Viral Drink Guide",
    previewUrl:
      "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/99/da/ff/99daffce-cdde-59c6-5ae0-7f922ce411a8/mzaf_5621292401829922816.plus.aac.p.m4a",
    artwork:
      "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/a1/1c/ca/a11ccab6-7d4c-e041-d028-998bcebeb709/24UMGIM61704.rgb.jpg/100x100bb.jpg",
  },
  "austin-capitol-fireworks": {
    id: "austin-capitol-fireworks",
    title: "A Bar Song (Tipsy)",
    artist: "Shaboozey",
    vibe: "Austin Night Anthem",
    previewUrl:
      "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/46/6f/7f/466f7f67-0365-ddf8-16c2-e033371d2f7e/mzaf_3764341442720608698.plus.aac.p.m4a",
    artwork:
      "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/be/db/81/bedb81c3-ca23-a1b9-f275-59e46ae4fdb1/197342625517_cover.jpg/100x100bb.jpg",
  },
  "highway-billboard-concept": {
    id: "highway-billboard-concept",
    title: "Escape (The Piña Colada Song)",
    artist: "Rupert Holmes",
    vibe: "Piña Colada Roadtrip",
    previewUrl:
      "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/47/63/e5/4763e510-a446-d285-2e90-b743ceae62b2/mzaf_4218584407198042659.plus.aac.p.m4a",
    artwork:
      "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/3f/d7/3d/3fd73db9-d2dc-9769-8419-67ab5ae4a1f7/06UMGIM03861.rgb.jpg/100x100bb.jpg",
  },
  "proposal-meme-she-said-yes": {
    id: "proposal-meme-she-said-yes",
    title: "Marry You",
    artist: "Bruno Mars",
    vibe: "She Said Yes",
    previewUrl:
      "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/d1/97/a2/d197a2c2-fde1-1236-1a87-522408b3ec4a/mzaf_4209160621342890082.plus.aac.p.m4a",
    artwork:
      "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/98/ae/c2/98aec2e1-3be4-0311-1b44-69348fc87abb/075679956484.jpg/100x100bb.jpg",
  },
  "payday-meme-1201am": {
    id: "payday-meme-1201am",
    title: "24K Magic",
    artist: "Bruno Mars",
    vibe: "Payday Midnight",
    previewUrl:
      "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/45/c4/cb/45c4cb28-670f-f1fe-9678-7fa1601bbb5a/mzaf_2006385778979520718.plus.aac.p.m4a",
    artwork:
      "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/e3/47/a0/e347a0cc-87ce-5d05-d560-176c7d48f66e/075679904119.jpg/100x100bb.jpg",
  },
  "tag-that-friend-meme": {
    id: "tag-that-friend-meme",
    title: "Pursuit of Happiness (feat. MGMT & Ratatat)",
    artist: "Kid Cudi",
    vibe: "First One at the Party",
    previewUrl:
      "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/9f/96/a3/9f96a3f7-921c-08dd-b99e-8360f0ac2768/mzaf_5554590330721672539.plus.aac.p.m4a",
    artwork:
      "https://is1-ssl.mzstatic.com/image/thumb/Music122/v4/e1/cb/32/e1cb3268-1ba1-2c11-2f47-92ee469fac6a/09UMGIM33420.rgb.jpg/100x100bb.jpg",
  },
  "complete-this-sentence": {
    id: "complete-this-sentence",
    title: "Celebration",
    artist: "Kool & The Gang",
    vibe: "Celebration Classic",
    previewUrl:
      "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/08/a2/0b/08a20b4a-ec07-2efc-f000-bd23db36672c/mzaf_3503892147503876458.plus.aac.p.m4a",
    artwork:
      "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/ad/28/93/ad2893b3-364e-70d4-96df-e991092fc562/06UMGIM01158.rgb.jpg/100x100bb.jpg",
  },
  "whats-your-pick-poll": {
    id: "whats-your-pick-poll",
    title: "Snooze",
    artist: "SZA",
    vibe: "Silky R&B Vibe",
    previewUrl:
      "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/b3/9b/ca/b39bca57-2627-1aec-77af-cbf551205394/mzaf_4430383240210492712.plus.aac.p.m4a",
    artwork:
      "https://is1-ssl.mzstatic.com/image/thumb/Music122/v4/62/93/13/6293132e-20ff-67ab-3d1f-96bb6797a6ba/196589564955.jpg/100x100bb.jpg",
  },
  "quiz-oldest-beverage": {
    id: "quiz-oldest-beverage",
    title: "Get Lucky",
    artist: "Daft Punk, Pharrell Williams & Nile Rodgers",
    vibe: "Upbeat Trivia Groove",
    previewUrl:
      "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/72/53/10/725310b8-0e82-9d20-8898-0f1fc47b4cd9/mzaf_13147817334462660235.plus.aac.p.m4a",
    artwork:
      "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/86/b1/92/86b192cf-ceb6-6e51-9361-dc4a35e95d22/196589921154.jpg/100x100bb.jpg",
  },
};

const TARGET_VOLUME = 0.65;

class TrendingPosterSongEngine {
  private audioEl: HTMLAudioElement | null = null;
  private activeId: PosterTrackId | null = null;
  private fadeTimer: number | null = null;
  private playing = false;

  private getAudio(): HTMLAudioElement {
    if (!this.audioEl) {
      this.audioEl = new Audio();
      this.audioEl.loop = true;
      this.audioEl.preload = "auto";
      this.audioEl.volume = 0;
    }
    return this.audioEl;
  }

  private clearFade() {
    if (this.fadeTimer !== null) {
      window.clearInterval(this.fadeTimer);
      this.fadeTimer = null;
    }
  }

  private fadeTo(el: HTMLAudioElement, target: number, ms: number, onDone?: () => void) {
    this.clearFade();
    const steps = 10;
    const interval = Math.max(15, Math.round(ms / steps));
    const start = el.volume;
    const delta = (target - start) / steps;
    let step = 0;
    this.fadeTimer = window.setInterval(() => {
      step += 1;
      if (step >= steps) {
        el.volume = Math.max(0, Math.min(1, target));
        this.clearFade();
        onDone?.();
      } else {
        el.volume = Math.max(0, Math.min(1, start + delta * step));
      }
    }, interval);
  }

  public play(trackId: PosterTrackId): boolean {
    const track = POSTER_TRACKS[trackId];
    if (!track) return false;

    const el = this.getAudio();

    if (this.playing && this.activeId === trackId && !el.paused) {
      return true;
    }

    this.clearFade();
    this.activeId = trackId;
    this.playing = true;

    if (el.src !== track.previewUrl) {
      el.pause();
      el.src = track.previewUrl;
      el.currentTime = 0;
    }

    el.muted = false;
    el.volume = 0.1;

    const p = el.play();
    if (p) {
      p.then(() => {
        if (this.activeId === trackId && this.playing) {
          this.fadeTo(el, TARGET_VOLUME, 320);
        }
      }).catch(() => {
        if (this.activeId === trackId && el.src !== `${window.location.origin}/music.m4a`) {
          el.src = "/music.m4a";
          el.play()
            .then(() => this.fadeTo(el, TARGET_VOLUME, 320))
            .catch(() => {
              this.playing = false;
            });
        } else {
          this.playing = false;
        }
      });
    }
    return true;
  }

  public stop(immediate = false) {
    this.playing = false;
    this.activeId = null;
    if (!this.audioEl) return;
    const el = this.audioEl;
    if (immediate || el.paused) {
      this.clearFade();
      el.pause();
      el.volume = 0;
      return;
    }
    this.fadeTo(el, 0, 240, () => {
      el.pause();
    });
  }

  public isPlaying(): boolean {
    return this.playing;
  }

  public getCurrentTrackId(): PosterTrackId | null {
    return this.activeId;
  }
}

export const posterSoundtrackEngine = new TrendingPosterSongEngine();
