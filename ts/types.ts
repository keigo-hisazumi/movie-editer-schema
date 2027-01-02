/* このファイルは scripts/gen-types.mjs が movie_editer_schema/schema.json から作る。手で書き換えない（npm run gen） */

/**
 * 元動画の時刻 "HH:MM:SS.mmm"（movie-editer の shorts/timefmt.py の hms）
 *
 * This interface was referenced by `MovieEditerSchema`'s JSON-Schema
 * via the `definition` "Hms".
 */
export type Hms = string;
/**
 * 日時（ISO 8601）
 *
 * This interface was referenced by `MovieEditerSchema`'s JSON-Schema
 * via the `definition` "IsoTime".
 */
export type IsoTime = string;
/**
 * 元動画の区間 [開始, 終了]
 *
 * @minItems 2
 * @maxItems 2
 *
 * This interface was referenced by `MovieEditerSchema`'s JSON-Schema
 * via the `definition` "HmsRange".
 */
export type HmsRange = [Hms, Hms];
/**
 * 元動画の区間 [開始, 終了]（秒）
 *
 * @minItems 2
 * @maxItems 2
 *
 * This interface was referenced by `MovieEditerSchema`'s JSON-Schema
 * via the `definition` "SecRange".
 */
export type SecRange = [number, number];
/**
 * 出力画面の位置 [x, y]（px）
 *
 * @minItems 2
 * @maxItems 2
 *
 * This interface was referenced by `MovieEditerSchema`'s JSON-Schema
 * via the `definition` "Point".
 */
export type Point = [number, number];
/**
 * 間 [元動画の時刻, 秒]
 *
 * @minItems 2
 *
 * This interface was referenced by `MovieEditerSchema`'s JSON-Schema
 * via the `definition` "Pause".
 */
export type Pause = [Hms, number];
/**
 * クリップに付けたエフェクトの表示名（ウィグル・波形ワープなど。モーション・不透明度・テキストは除く。.prproj。前の版には無い）
 *
 * This interface was referenced by `MovieEditerSchema`'s JSON-Schema
 * via the `definition` "FinishEffects".
 */
export type FinishEffects = string[];
/**
 * クリップの頭（in：登場）・終わり（out：退場）に付けたトランジション（スプリングモーション・ポップなど。.prproj。前の版には無い）
 *
 * This interface was referenced by `MovieEditerSchema`'s JSON-Schema
 * via the `definition` "FinishTransitions".
 */
export type FinishTransitions = {
  at: 'in' | 'out';
  name: string;
}[];
/**
 * ai：AI の下書き／human：人の手直し
 *
 * This interface was referenced by `MovieEditerSchema`'s JSON-Schema
 * via the `definition` "EditBy".
 */
export type EditBy = 'ai' | 'human';
/**
 * draft：AI の下書き（/cut）／cut：カットの調整／captions：字幕の調整
 *
 * This interface was referenced by `MovieEditerSchema`'s JSON-Schema
 * via the `definition` "EditStep".
 */
export type EditStep = 'draft' | 'cut' | 'captions';
/**
 * SourcesDoc の data の中身
 *
 * This interface was referenced by `MovieEditerSchema`'s JSON-Schema
 * via the `definition` "SourceItems".
 */
export type SourceItems = SourceItem[];
/**
 * topics：トピックだけ／cut：選んだトピックのカット／learn：微調整した XML とカットの違いを学ぶ／short：微調整した XML からショート（いまはボタンを出していない）／scan：一覧を送り直すだけ／voice：声の処理（voice-adjuster）を作り直す（いまは studio だけ）／delete：カット（topics の1つの topic_XX/）を出力フォルダの _ゴミ箱 に移す（ビューアの「削除」。Claude Code は使わない）／tidy：学び（cut_learning.md・short_learning.md）の棚卸しの案を出力フォルダの _棚卸し/案/ に作る（今のファイルは変えない。ME Hub の「棚卸し」。video は空）／recut：カットを作り直す（topics の1つの topic_XX/ を delete と同じく _ゴミ箱 に移してから /cut。studio で直した版も一緒に移るので、字幕の下書きから新しく作り直す。動画一覧の「一覧を見る」の「作り直す」）
 *
 * This interface was referenced by `MovieEditerSchema`'s JSON-Schema
 * via the `definition` "RequestAction".
 */
export type RequestAction = 'topics' | 'cut' | 'learn' | 'short' | 'scan' | 'voice' | 'delete' | 'tidy' | 'recut';
/**
 * This interface was referenced by `MovieEditerSchema`'s JSON-Schema
 * via the `definition` "RequestStatus".
 */
export type RequestStatus = 'queued' | 'running' | 'done' | 'error';
/**
 * 依頼をどこから出したか。viewer：ビューア（Firestore）／studio：movie-editer-studio（serve の POST /api/jobs）／cli：コマンド
 *
 * This interface was referenced by `MovieEditerSchema`'s JSON-Schema
 * via the `definition` "RequestOrigin".
 */
export type RequestOrigin = 'viewer' | 'studio' | 'cli';
/**
 * GET /api/jobs の返事（新しい順）
 *
 * This interface was referenced by `MovieEditerSchema`'s JSON-Schema
 * via the `definition` "JobItems".
 */
export type JobItems = JobItem[];
/**
 * GET /api/v/<動画名>/topics の返事（ID の順）
 *
 * This interface was referenced by `MovieEditerSchema`'s JSON-Schema
 * via the `definition` "TopicItems".
 */
export type TopicItems = TopicItem[];
/**
 * GET /api/trash の返事（新しく移した順）
 *
 * This interface was referenced by `MovieEditerSchema`'s JSON-Schema
 * via the `definition` "TrashItems".
 */
export type TrashItems = TrashItem[];
/**
 * doctor の項目の結果
 *
 * This interface was referenced by `MovieEditerSchema`'s JSON-Schema
 * via the `definition` "DoctorStatus".
 */
export type DoctorStatus = 'ok' | 'missing' | 'warn' | 'error' | 'skip';
/**
 * This interface was referenced by `MovieEditerSchema`'s JSON-Schema
 * via the `definition` "SetupTaskStatus".
 */
export type SetupTaskStatus = 'running' | 'done' | 'error';

/**
 * movie-editer（パイプライン）と movie-editer-viewer（ビューア）がやりとりするデータの形。Firestore のドキュメントと、その中の data（JSON 文字列）の中身。時刻は特に書かなければ元動画の秒
 */
export interface MovieEditerSchema {
  [k: string]: unknown;
}
/**
 * This interface was referenced by `MovieEditerSchema`'s JSON-Schema
 * via the `definition` "FileDesc".
 */
export interface FileDesc {
  name: string;
  desc: string;
}
/**
 * Firestore の videos/{動画名} のドキュメント（movie-editer の shorts/publish.py の publish）
 *
 * This interface was referenced by `MovieEditerSchema`'s JSON-Schema
 * via the `definition` "VideoDoc".
 */
export interface VideoDoc {
  /**
   * data の形式の版（SCHEMA_VERSION）
   */
  schema: number;
  /**
   * 動画名（元動画のファイル名から拡張子を除いたもの）
   */
  name: string;
  /**
   * 出力フォルダのファイルの最終更新
   */
  updated: string;
  /**
   * 送った日時
   */
  published: string;
  topics_count: number;
  shorts_count: number;
  /**
   * 段階式のカットの数（topic_XX/。前の版の publish には無い）
   */
  cuts_count?: number;
  /**
   * 出力フォルダの中身の要約（変わったかを見分ける。前の版の publish には無い）
   */
  sig?: string;
  /**
   * VideoData の JSON 文字列（Firestore は配列の中の配列を持てないため）
   */
  data: string;
}
/**
 * VideoDoc の data の中身（movie-editer の shorts/publish.py の build_data）
 *
 * This interface was referenced by `MovieEditerSchema`'s JSON-Schema
 * via the `definition` "VideoData".
 */
export interface VideoData {
  schema: number;
  name: string;
  updated: IsoTime;
  /**
   * 配信の長さ（秒。分からなければ null）
   */
  stream_length: number | null;
  /**
   * topics.yaml（無い・読めなければ null）
   */
  topics: Topic[] | null;
  topics_error: string;
  /**
   * 前の形式の topics.md だけがある
   */
  legacy_topics: boolean;
  /**
   * cuts.yaml（id はトピックの ID。無い・読めなければ null）
   */
  cuts?: CutSpec[] | null;
  cuts_error?: string;
  /**
   * topic_XX/ のカット・学習・ショートの状態
   */
  topic_cuts?: TopicCut[];
}
/**
 * topics.yaml の1トピック（movie-editer の shorts/topics.py）。start は元動画の秒
 *
 * This interface was referenced by `MovieEditerSchema`'s JSON-Schema
 * via the `definition` "Topic".
 */
export interface Topic {
  id: number;
  start: number;
  title: string;
  summary: string;
  points: string[];
}
/**
 * cuts.yaml の1項目（movie-editer の shorts/cutspec.py）。時刻は元動画の秒
 *
 * This interface was referenced by `MovieEditerSchema`'s JSON-Schema
 * via the `definition` "CutSpec".
 */
export interface CutSpec {
  /**
   * トピックの ID
   */
  id: number;
  start: number;
  end: number;
  title: string;
  titles: string[];
  heading: string;
  summary: string;
  reason: string;
  drop: SecRange[];
  bgm: string | null;
  bgm_offset: number;
  bgm_db?: number | null;
  se: SoundCue[];
  images: ImageCue[];
}
/**
 * 効果音1つ（movie-editer の shorts/cutspec.py）
 *
 * This interface was referenced by `MovieEditerSchema`'s JSON-Schema
 * via the `definition` "SoundCue".
 */
export interface SoundCue {
  at: number;
  file: string;
  /**
   * 声との音量差（無ければ sound.se_db）
   */
  db: number | null;
}
/**
 * 重ねる画像・動画1つ（movie-editer の shorts/cutspec.py）
 *
 * This interface was referenced by `MovieEditerSchema`'s JSON-Schema
 * via the `definition` "ImageCue".
 */
export interface ImageCue {
  at: number;
  file: string;
  /**
   * 無ければ images.sec 秒
   */
  end: number | null;
  /**
   * 中心（出力の px。無ければ images の既定値）
   */
  pos?: Point | null;
  /**
   * 幅（px）。"band" で中央の帯いっぱい
   */
  width?: number | string | null;
}
/**
 * output/<動画名>/topic_XX/ のカット・微調整した XML・ショートの状態（movie-editer の shorts/topiccut.py の topic_summary）
 *
 * This interface was referenced by `MovieEditerSchema`'s JSON-Schema
 * via the `definition` "TopicCut".
 */
export interface TopicCut {
  /**
   * topic_XX
   */
  name: string;
  topic: number;
  files: string[];
  /**
   * cut.json（まだなら null）
   */
  cut: CutMemo | null;
  /**
   * 人が微調整して書き出した XML のファイル名
   */
  adjusted: string | null;
  adjusted_mtime: IsoTime | null;
  /**
   * ショートの memo.json（まだなら null）
   */
  memo: Memo | null;
  /**
   * learn.json の要約（まだなら null）
   */
  learn?: LearnBrief | null;
  /**
   * lessons.yaml（まだなら null）
   */
  lessons?: Lessons | null;
  /**
   * edit.json の版（無ければ null。前の版の publish には無い）
   */
  revision?: number | null;
}
/**
 * topic_XX/cut.json（movie-editer の shorts/topiccut.py の make_cut）
 *
 * This interface was referenced by `MovieEditerSchema`'s JSON-Schema
 * via the `definition` "CutMemo".
 */
export interface CutMemo {
  topic: number;
  title: string;
  titles: string[];
  heading: string;
  summary: string;
  reason: string;
  start: Hms;
  end: Hms;
  duration: number;
  /**
   * 詰めたものの種類ごとの秒
   */
  removed: {
    [k: string]: number;
  };
  /**
   * 残した区間
   */
  cuts: HmsRange[];
  drop: HmsRange[];
  files: FileDesc[];
  made: IsoTime;
}
/**
 * topic_XX/memo.json（ショート。movie-editer の shorts/make_short.py）。いまの段階式では作らないので、どれも任意
 *
 * This interface was referenced by `MovieEditerSchema`'s JSON-Schema
 * via the `definition` "Memo".
 */
export interface Memo {
  spec?: {
    id?: number;
    title?: string;
    titles?: string[];
    summary?: string;
    reason?: string;
    start?: string;
    end?: string;
  };
  duration?: number;
  note?: string;
  start?: string;
  end?: string;
  snap?: string;
  removed?: {
    [k: string]: number;
  };
  cuts?: HmsRange[];
  drop?: HmsRange[];
  fillers?: {
    at: string;
    text: string;
  }[];
  texts?: {
    name: string;
    text: string;
    font: string;
    size: number;
    color: string;
  }[];
  bgm?: {
    name: string;
    from: number;
    db: number;
  } | null;
  se?: {
    at: number;
    name: string;
    db: number;
  }[];
  voice_db?: number | null;
  sound_notes?: string[];
  images?: {
    name: string;
    start: number;
    end: number;
  }[];
  image_notes?: string[];
  files?: FileDesc[];
  topic?: number;
  /**
   * 読み込んだ微調整の XML
   */
  source_xml?: string;
  source_notes?: string[];
}
/**
 * topic_XX/learn.json の要約（movie-editer の shorts/topiccut.py の _learn_brief）
 *
 * This interface was referenced by `MovieEditerSchema`'s JSON-Schema
 * via the `definition` "LearnBrief".
 */
export interface LearnBrief {
  adjusted_xml: string;
  adjusted_mtime: string;
  cut: Span;
  adjusted: Span;
  /**
   * +：人が頭を遅らせた
   */
  head: number;
  /**
   * -：人が終わりを早めた
   */
  tail: number;
  removed_sec: number;
  added_sec: number;
  counts: {
    [k: string]: number;
  };
  changes: LearnChange[];
  /**
   * 人が詰めた間
   */
  pauses_removed?: Pause[] | null;
  /**
   * 人が戻した間
   */
  pauses_added?: Pause[] | null;
  notes?: string[] | null;
  /**
   * 仕上がり（前の版の learn.json には無い）
   */
  finish?: Finish | null;
  made: string;
}
/**
 * This interface was referenced by `MovieEditerSchema`'s JSON-Schema
 * via the `definition` "Span".
 */
export interface Span {
  start: Hms;
  end: Hms;
  duration: number;
  count: number;
}
/**
 * 文ごとの違い（movie-editer の shorts/learn.py）
 *
 * This interface was referenced by `MovieEditerSchema`'s JSON-Schema
 * via the `definition` "LearnChange".
 */
export interface LearnChange {
  start: Hms;
  end: Hms;
  text: string;
  /**
   * 外した・一部を外した・戻した・一部を戻した
   */
  change: string;
  /**
   * 一部を外した・戻した語
   */
  words?: string;
  /**
   * 戻した文がカットでなぜ外れていたか
   */
  why?: string;
  /**
   * 外した文が、仕上がりの元動画のクリップが無い所の文字に出ている（残しているかもしれない）
   */
  in_gap?: string;
}
/**
 * 人が仕上げたショートの作り（movie-editer の shorts/finish.py。learn.json の finish）。Premiere のプロジェクト（.prproj）から読む（読めないときは Premiere から書き出した FCP7 XML）。時刻はショートの秒
 *
 * This interface was referenced by `MovieEditerSchema`'s JSON-Schema
 * via the `definition` "Finish".
 */
export interface Finish {
  /**
   * 読んだファイル（XML か .prproj）の名前
   */
  xml: string;
  /**
   * 読んだものの種類（前の版の learn.json には無い。無ければ xml）
   */
  source?: 'xml' | 'prproj';
  duration: number;
  size: Point;
  /**
   * 元動画のクリップの数
   */
  clips: number;
  /**
   * ずっと出ている文字（タイトル・見出し）
   */
  title: string | null;
  /**
   * カットの「見出し」「タイトル案N」と同じなら、その名前
   */
  title_match: string | null;
  /**
   * ずっと出ている文字（タイトル・見出し・名前など。前の版には無い）
   */
  screen_texts?: {
    text: string;
    font?: string;
    /**
     * 画面の文字の型など、ネストしたシーケンスの名前（.prproj）
     */
    nested?: string;
  }[];
  zoom: {
    scale: number | null;
    pos: Point | null;
    sec: number;
    count: number;
  }[];
  /**
   * 寄りの動き（モーションのキーフレーム。.prproj だけ。前の版には無い）
   */
  zoom_moves?: {
    start: number;
    end: number;
    from: number | null;
    to: number | null;
    from_pos?: Point | null;
    to_pos?: Point | null;
    said?: string;
  }[];
  /**
   * 元動画の順から動かしたクリップ（先出し）
   */
  moved: {
    start: number;
    end: number;
    src: string;
    said: string;
    /**
     * 冒頭に出した、元動画でほかのクリップより後の所（締めのセリフの先出し。前の版には無い）
     */
    hook?: boolean;
  }[];
  /**
   * 元動画のクリップが無い所と、そこに出ている文字
   */
  gaps: {
    start: number;
    end: number;
    texts: string[];
  }[];
  captions: {
    start: number;
    end: number;
    text: string;
    /**
     * 字幕のスタイル名（.prproj の字幕トラックのスタイル。話す人ごとなど）
     */
    style?: string | null;
    font?: string | null;
    /**
     * 字幕トラックの番号（1 から。.prproj）
     */
    track?: number;
  }[];
  caption_stats: {
    count: number;
    max_chars: number;
    avg_chars: number;
    avg_sec: number;
  };
  /**
   * 字幕のスタイルごとの数とフォント（.prproj。前の版には無い）
   */
  caption_styles?: {
    style: string | null;
    font: string | null;
    count: number;
  }[];
  /**
   * 作った字幕（base の srt）と比べた、人の字幕の直し。元動画の時刻でつき合わせる（前の版には無い。比べられなければ null）
   */
  caption_changes?: null | {
    /**
     * 比べた字幕のファイル（edit.srt・studio.srt・cut.srt）
     */
    base: string;
    /**
     * 違いの種類ごとの数
     */
    counts: {
      [k: string]: number;
    };
    /**
     * そのまま以外の違い
     */
    items: {
      /**
       * 区切りを変えた・直した・足した・消した・強調の文字にした・強調の文字の間は消した・カットで外した
       */
      change: string;
      /**
       * 仕上がりのショートの秒（声も無くなったものには無い）
       */
      start?: number;
      end?: number;
      /**
       * 消した字幕の元動画の時刻
       */
      src?: string;
      before: string;
      after: string;
      style?: string;
    }[];
  };
  emphasis: {
    start: number;
    end: number;
    said?: string;
    text: string;
    track: number;
    over_caption: boolean;
    font?: string | null;
    /**
     * 使っているフォントの並び（.prproj。前の版には無い）
     */
    fonts?: string[];
    /**
     * スタイル名（.prproj。強調・黄金・大森字幕など。名前を付けていないものは「テキストスタイル」。前の版には無い）
     */
    style?: string | null;
    /**
     * 位置（出力の px。.prproj）
     */
    pos?: Point | null;
    /**
     * スケール（%。.prproj）
     */
    scale?: number | null;
    /**
     * 不透明度（%。.prproj）
     */
    opacity?: number | null;
    /**
     * 字幕と同じスタイル・フォントのまま（字幕からグラフィックに変え、位置・大きさだけ変えたもの。.prproj）
     */
    as_caption?: boolean;
    effects?: FinishEffects;
    transitions?: FinishTransitions;
  }[];
  /**
   * 強調の文字のスタイルごとの数・フォント・エフェクト・登場と退場の動き（.prproj。前の版には無い）
   */
  emphasis_styles?: {
    style: string | null;
    count: number;
    fonts: string[];
    effects: string[];
    transitions: string[];
    /**
     * そのスタイルで出した文字
     */
    texts?: string[];
  }[];
  images: {
    start: number;
    end: number;
    said?: string;
    name: string;
    track: number;
    scale: number | null;
    pos: Point | null;
    effects?: FinishEffects;
    transitions?: FinishTransitions;
  }[];
  /**
   * グラフィックのテンプレート（.aegraphic・.mogrt。コメント風の枠など。.prproj。前の版には無い）
   */
  templates?: {
    start: number;
    end: number;
    said?: string;
    name: string;
    track: number;
  }[];
  se: {
    start: number;
    end: number;
    said?: string;
    name: string;
    track: number;
    db: number;
  }[];
  bgm: {
    start: number;
    end: number;
    said?: string;
    name: string;
    track: number;
    db: number;
    from: number;
  }[];
  notes: string[];
}
/**
 * topic_XX/lessons.yaml（cut：カットの直しから、short：仕上がりから）
 *
 * This interface was referenced by `MovieEditerSchema`'s JSON-Schema
 * via the `definition` "Lessons".
 */
export interface Lessons {
  cut: string[];
  short: string[];
}
/**
 * フレームの区間。start を含み end を含まない（fps は EditDoc.fps）
 *
 * This interface was referenced by `MovieEditerSchema`'s JSON-Schema
 * via the `definition` "FrameRange".
 */
export interface FrameRange {
  start: number;
  end: number;
}
/**
 * 字幕1つ。start・end は元動画のフレーム番号（end は含まない）。カットを直しても元の発話に付いたままになるよう、ショートの時刻でなく元動画の時刻で持つ
 *
 * This interface was referenced by `MovieEditerSchema`'s JSON-Schema
 * via the `definition` "EditCaption".
 */
export interface EditCaption {
  start: number;
  end: number;
  /**
   * 表示する文字（1行）
   */
  text: string;
}
/**
 * topic_XX/edit.json（トピックの編集の記録。カットと字幕の正本で、XML・srt はここから作る）。保存のたびに revision を上げ、前の版は topic_XX/edits/ に残す
 *
 * This interface was referenced by `MovieEditerSchema`'s JSON-Schema
 * via the `definition` "EditDoc".
 */
export interface EditDoc {
  /**
   * edit.json の形式の版
   */
  format: 1;
  /**
   * 動画名
   */
  video: string;
  topic: number;
  /**
   * フレームを数える fps（movie-editer の probe.py の edit_fps。可変フレームレートの録画も 30）
   */
  fps: number;
  /**
   * 版（1 から。保存のたびに +1）
   */
  revision: number;
  by: EditBy;
  step: EditStep;
  made: IsoTime;
  /**
   * 直したことのメモ（任意）
   */
  note?: string;
  /**
   * 残す区間（元動画のフレーム番号）。並び順がショートの順
   */
  keeps: FrameRange[];
  hook?: FrameRange1;
  /**
   * 字幕（元動画のフレーム番号。ショートの時刻順）
   */
  captions: EditCaption[];
}
/**
 * フレームの区間。start を含み end を含まない（fps は EditDoc.fps）
 */
export interface FrameRange1 {
  start: number;
  end: number;
}
/**
 * Firestore の sources/learning（出力フォルダ直下の学び。movie-editer の shorts/publish.py の publish_learning）
 *
 * This interface was referenced by `MovieEditerSchema`'s JSON-Schema
 * via the `definition` "LearningDoc".
 */
export interface LearningDoc {
  updated: IsoTime;
  /**
   * cut_learning.md
   */
  cut: string;
  /**
   * short_learning.md
   */
  short: string;
}
/**
 * 学びのファイル 1 つの大きさ（movie-editer の shorts/tidy.py）
 *
 * This interface was referenced by `MovieEditerSchema`'s JSON-Schema
 * via the `definition` "TidyFile".
 */
export interface TidyFile {
  /**
   * cut：cut_learning.md／short：short_learning.md
   */
  key: 'cut' | 'short';
  /**
   * ファイル名
   */
  name: string;
  /**
   * 「事例」より前（/cut・/short が従う決め方）の大きさ（UTF-8 のバイト数）
   */
  rules_bytes: number;
  /**
   * ファイル全体の大きさ
   */
  total_bytes: number;
  /**
   * rules_bytes が目安（TidySummary.limit_kb）を超えている
   */
  over: boolean;
}
/**
 * 学びの棚卸しの要約。serve の GET /api/learning/tidy が返し、ServeStatus.learning にも入る（ME Hub が札と通知を出すのに使う）
 *
 * This interface was referenced by `MovieEditerSchema`'s JSON-Schema
 * via the `definition` "TidySummary".
 */
export interface TidySummary {
  /**
   * 棚卸しを促す目安（「事例」より前の大きさ、KB。config の learning.tidy_kb）
   */
  limit_kb: number;
  files: TidyFile[];
  /**
   * 棚卸しを促す（どれかが目安を超え、案がまだ無く、見送ったときより大きくなった）
   */
  due: boolean;
  /**
   * 棚卸しの案（出力フォルダの _棚卸し/案/）がある
   */
  draft: boolean;
  /**
   * 最後に反映した時刻（まだなら null）
   */
  last: IsoTime | null;
}
/**
 * 棚卸しの案の 1 つのファイル
 *
 * This interface was referenced by `MovieEditerSchema`'s JSON-Schema
 * via the `definition` "TidyDraftFile".
 */
export interface TidyDraftFile {
  key: 'cut' | 'short';
  name: string;
  /**
   * 今のファイルの中身
   */
  current: string;
  /**
   * 案の中身（反映するとこれに置き換わる）
   */
  draft: string;
  /**
   * 控えのファイル（<名前>_控え.md）に足す中身（/cut・/short は読まない。無ければ空）
   */
  archive: string;
}
/**
 * serve の GET /api/learning/tidy/draft の返事（案が無ければ 404）
 *
 * This interface was referenced by `MovieEditerSchema`'s JSON-Schema
 * via the `definition` "TidyDraft".
 */
export interface TidyDraft {
  /**
   * 日時（ISO 8601）
   */
  made: string;
  /**
   * 案を作った後に今のファイルが変わった（学習があった。反映できないので作り直す）
   */
  stale: boolean;
  /**
   * 何をまとめた・控えへ移した・消したかの一覧（Markdown。_棚卸し/案/変更点.md）
   */
  summary: string;
  files: TidyDraftFile[];
}
/**
 * serve の POST /api/learning/tidy/apply の返事（案を今のファイルに反映し、前の版を _棚卸し/前の版/<日時>/ に残す）。案が古い・無ければ 409・404
 *
 * This interface was referenced by `MovieEditerSchema`'s JSON-Schema
 * via the `definition` "TidyApplied".
 */
export interface TidyApplied {
  /**
   * 置き換えたファイル
   */
  applied: string[];
  /**
   * 前の版を残した場所（出力フォルダからの場所）
   */
  backup: string;
}
/**
 * serve の GET /api/learning/archive の返事：控えのファイル（cut_learning_控え.md・short_learning_控え.md。棚卸しで移した古い事例。/cut・/short は読まない。Firestore には送らない）。無ければ空
 *
 * This interface was referenced by `MovieEditerSchema`'s JSON-Schema
 * via the `definition` "LearningArchive".
 */
export interface LearningArchive {
  cut: string;
  short: string;
}
/**
 * Firestore の sources/all（元動画の一覧。movie-editer の shorts/remote.py）
 *
 * This interface was referenced by `MovieEditerSchema`'s JSON-Schema
 * via the `definition` "SourcesDoc".
 */
export interface SourcesDoc {
  /**
   * 日時（ISO 8601）
   */
  updated: string;
  count: number;
  /**
   * SourceItem[] の JSON 文字列
   */
  data: string;
}
/**
 * video_dir の元動画1本と、その出力フォルダの状態（movie-editer の shorts/remote.py の scan_sources）
 *
 * This interface was referenced by `MovieEditerSchema`'s JSON-Schema
 * via the `definition` "SourceItem".
 */
export interface SourceItem {
  /**
   * 動画名（出力フォルダ名）
   */
  name: string;
  /**
   * video_dir からの相対パス（依頼の video に使う）
   */
  rel: string;
  size: number;
  mtime: IsoTime;
  transcript: boolean;
  /**
   * topics.yaml の件数（無ければ null、読めなければ -1）
   */
  topics: number | null;
  /**
   * カットの数（topic_XX/）
   */
  cuts?: number;
  /**
   * ショートの数（topic_XX/）
   */
  topic_shorts?: number;
  /**
   * 微調整を学習したトピックの数
   */
  learned?: number;
}
/**
 * Firestore の requests/{id}。ビューア（と、studio の依頼を serve が origin: studio で）が queued で書き、movie-editer の watch（shorts/remote.py）が状態を書き戻す。created は Firestore の Timestamp なので JSON では形を決めない
 *
 * This interface was referenced by `MovieEditerSchema`'s JSON-Schema
 * via the `definition` "RequestDoc".
 */
export interface RequestDoc {
  action: RequestAction;
  /**
   * SourceItem.rel（scan は空）
   */
  video: string;
  /**
   * cut・learn・short・delete・recut のトピック ID
   */
  topics?: number[];
  status: RequestStatus;
  /**
   * Firestore の serverTimestamp()
   */
  created: {
    [k: string]: unknown;
  };
  /**
   * 依頼したユーザーのメールアドレス
   */
  by: string;
  started?: IsoTime;
  finished?: IsoTime;
  step?: string;
  /**
   * Claude Code の報告
   */
  log?: string;
  error?: string;
  /**
   * 無ければ viewer
   */
  origin?: 'viewer' | 'studio' | 'cli';
}
/**
 * serve の API（GET /api/jobs・POST /api/jobs）が返す依頼 1 件（movie-editer の shorts/jobs.py の Job）。RequestDoc から Firestore の Timestamp と by を除き、id と created（ISO 8601）を持つ
 *
 * This interface was referenced by `MovieEditerSchema`'s JSON-Schema
 * via the `definition` "JobItem".
 */
export interface JobItem {
  /**
   * 依頼の ID（ビューアから来たものは Firestore のドキュメントの ID）
   */
  id: string;
  origin: RequestOrigin;
  action: RequestAction;
  /**
   * SourceItem.rel（scan は空）
   */
  video: string;
  /**
   * cut・learn・short・delete・recut のトピック ID
   */
  topics?: number[];
  status: RequestStatus;
  created: IsoTime;
  started?: IsoTime;
  finished?: IsoTime;
  step?: string;
  /**
   * Claude Code の報告
   */
  log?: string;
  error?: string;
}
/**
 * serve の API（GET /api/v/<動画名>/topics）が返すトピック 1 件。topics.yaml の 1 件（Topic）と topic_XX/ の状態
 *
 * This interface was referenced by `MovieEditerSchema`'s JSON-Schema
 * via the `definition` "TopicItem".
 */
export interface TopicItem {
  id: number;
  /**
   * 元動画の秒
   */
  start: number;
  title: string;
  summary: string;
  points: string[];
  /**
   * カットがある（topic_XX/cut.json）
   */
  cut: boolean;
  /**
   * edit.json の版（無ければ null）
   */
  revision: number | null;
  /**
   * edit.json の版を作ったもの（無ければ null）
   */
  by: EditBy | null;
  /**
   * edit.json の版の段階（無ければ null）
   */
  step: EditStep | null;
  /**
   * ショートを作った（topic_XX/memo.json）
   */
  short: boolean;
  /**
   * 微調整を学習した（topic_XX/learn.json）
   */
  learned: boolean;
}
/**
 * 出力フォルダの _ゴミ箱 にあるもの 1 つ（ME Hub の「削除」で移したカットの topic_XX/ など）。serve の GET /api/trash が返す（movie-editer の shorts/trash.py）
 *
 * This interface was referenced by `MovieEditerSchema`'s JSON-Schema
 * via the `definition` "TrashItem".
 */
export interface TrashItem {
  /**
   * ゴミ箱の中の場所（<日時>/<元の場所>。POST /api/trash/restore に渡す）
   */
  id: string;
  /**
   * 元の場所（出力フォルダからの場所。例 20261017/topic_02）
   */
  path: string;
  /**
   * 動画名（元の場所の最初のフォルダ）
   */
  video: string;
  /**
   * トピック ID（topic_XX なら。ほかは null）
   */
  topic: number | null;
  /**
   * トピックの題（topics.yaml から。分からなければ空）
   */
  title: string;
  /**
   * 日時（ISO 8601）
   */
  moved: string;
  /**
   * 日時（ISO 8601）
   */
  expires: string;
  /**
   * 元の場所にもう同じ名前のものがある（戻せない。作り直したカットなど）
   */
  conflict: boolean;
}
/**
 * POST /api/trash/restore の返事（{"id": TrashItem.id} を送ると元の場所に戻す）
 *
 * This interface was referenced by `MovieEditerSchema`'s JSON-Schema
 * via the `definition` "TrashRestore".
 */
export interface TrashRestore {
  /**
   * 戻した元の場所（TrashItem.path）
   */
  restored: string;
}
/**
 * ビューアの依頼の待ち受け（movie-editer の shorts/remote.py の Watcher）の様子
 *
 * This interface was referenced by `MovieEditerSchema`'s JSON-Schema
 * via the `definition` "WatchStatus".
 */
export interface WatchStatus {
  /**
   * 待ち受けを動かしている（--watch で起動し、鍵と元動画のフォルダが設定されている）
   */
  enabled: boolean;
  /**
   * Firestore につながっている
   */
  connected: boolean;
  /**
   * 動かしていない・つながらない理由（無ければ空）
   */
  reason: string;
  /**
   * 最後に元動画の一覧を送った時刻（まだなら null）
   */
  last_scan: IsoTime | null;
}
/**
 * 依頼の列の要約
 *
 * This interface was referenced by `MovieEditerSchema`'s JSON-Schema
 * via the `definition` "JobsSummary".
 */
export interface JobsSummary {
  /**
   * 処理中の依頼（無ければ null）
   */
  running: JobItem | null;
  /**
   * 待っている依頼の数
   */
  queued: number;
  /**
   * 最後に終わった依頼（log は入れない。無ければ null）
   */
  last: JobItem | null;
}
/**
 * 元動画と出力フォルダのある外付けのドライブが、本体から使えるか
 *
 * This interface was referenced by `MovieEditerSchema`'s JSON-Schema
 * via the `definition` "StorageStatus".
 */
export interface StorageStatus {
  /**
   * 使える（外付けのドライブを使わない設定でも true）
   */
  ok: boolean;
  /**
   * つながっていないドライブの名前（/Volumes/<名前>）
   */
  missing: string[];
  /**
   * つながっているのに読めない理由（macOS の許可など。無ければ空）
   */
  error: string;
}
/**
 * serve の API（GET /api/status）の返事（movie-editer の shorts/service.py）。studio が本体の様子を見る。host・schema・storage・restart は API 3 から、awake・upkeep は API 4 から、learning は API 6 から（前の serve には無い）
 *
 * This interface was referenced by `MovieEditerSchema`'s JSON-Schema
 * via the `definition` "ServeStatus".
 */
export interface ServeStatus {
  /**
   * serve の API の版（API を変えたら上がる。データの形式の版の schema とは別）
   */
  api: number;
  /**
   * 起動したときの movie-editer の git のコミット（読めなければ空）
   */
  commit: string;
  /**
   * いまのコミットと違う（git pull の後に起動し直していない）
   */
  outdated: boolean;
  started: IsoTime;
  /**
   * 常駐として起動された（環境変数 SHORTS_SERVICE=1）
   */
  service: boolean;
  watch: WatchStatus;
  jobs: JobsSummary;
  /**
   * serve が、動いている Mac に依頼の通知を自分で出すか（done：終わったとき、error：失敗したとき）
   */
  notify: {
    done: boolean;
    error: boolean;
  };
  /**
   * 本体が動いているマシンの名前（<名前>.local の <名前>）
   */
  host?: string;
  /**
   * 本体のデータの形式の版（SCHEMA_VERSION）
   */
  schema?: number;
  storage?: StorageStatus;
  /**
   * POST /api/service/restart で起動し直せる（常駐として起動され、合言葉が作ってある）
   */
  restart?: boolean;
  /**
   * 常駐の serve が Mac のスリープ（画面は除く）を止めている（caffeinate。Mac 以外・常駐でない・設定で止めていれば false）
   */
  awake?: boolean;
  upkeep?: UpkeepSummary;
  learning?: TidySummary1;
}
/**
 * ServeStatus.upkeep：本体が自分でする環境の確かめと準備（shorts/upkeep.py）の要約。studio のホームが知らせを出すのに使う
 *
 * This interface was referenced by `MovieEditerSchema`'s JSON-Schema
 * via the `definition` "UpkeepSummary".
 */
export interface UpkeepSummary {
  /**
   * 最後の確かめで必須の項目がすべて OK か（まだ確かめていなければ null）
   */
  ok: boolean | null;
  /**
   * movie-editer などに更新がある（doctor の update の項目が warn で、直し方が setup update）
   */
  update: boolean;
  /**
   * いま確かめている
   */
  checking: boolean;
  /**
   * いま動いている準備（shorts setup の項目名。無ければ null）
   */
  setup: string | null;
}
/**
 * 学びの棚卸しの要約（API 6 から）
 */
export interface TidySummary1 {
  /**
   * 棚卸しを促す目安（「事例」より前の大きさ、KB。config の learning.tidy_kb）
   */
  limit_kb: number;
  files: TidyFile[];
  /**
   * 棚卸しを促す（どれかが目安を超え、案がまだ無く、見送ったときより大きくなった）
   */
  due: boolean;
  /**
   * 棚卸しの案（出力フォルダの _棚卸し/案/）がある
   */
  draft: boolean;
  /**
   * 最後に反映した時刻（まだなら null）
   */
  last: IsoTime | null;
}
/**
 * doctor（movie-editer の shorts doctor --json）の 1 項目
 *
 * This interface was referenced by `MovieEditerSchema`'s JSON-Schema
 * via the `definition` "DoctorItem".
 */
export interface DoctorItem {
  /**
   * 項目の名前（venv・ffmpeg・video_dir・update など）
   */
  id: string;
  title: string;
  status: DoctorStatus;
  /**
   * 必須か（必須が ok でなければ本体は依頼を処理できない）
   */
  required: boolean;
  detail: string;
  /**
   * 直し方（kind：auto＝setup で直せる・pick_folder・pick_file＝フォルダ・ファイルを選んで setup config の arg に渡す・manual＝手でやる（help））。無ければ null
   */
  fix?: {} | null;
  /**
   * 外付けのドライブを待っている（足りないことにはしない）
   */
  waiting?: boolean;
}
/**
 * 本体の環境の確かめの結果（GET・POST /api/service/doctor の返事。movie-editer の shorts/upkeep.py）。本体が起動したときと 1 日 1 回、自分で確かめる
 *
 * This interface was referenced by `MovieEditerSchema`'s JSON-Schema
 * via the `definition` "DoctorReport".
 */
export interface DoctorReport {
  /**
   * 最後に確かめ終えた時刻（まだなら null）
   */
  checked: IsoTime | null;
  /**
   * ネットワークを使う確認（Firestore・git fetch）を飛ばした結果か
   */
  quick: boolean;
  /**
   * いま確かめている
   */
  checking: boolean;
  /**
   * 必須の項目がすべて OK か（まだ確かめていなければ null）
   */
  ok: boolean | null;
  items: DoctorItem[];
  /**
   * 確かめ自体ができなかった理由（無ければ空）
   */
  error: string;
}
/**
 * 本体が自分で動かす準備（shorts setup <項目>）。POST /api/service/setup の返事と、GET /api/service/setup の task
 *
 * This interface was referenced by `MovieEditerSchema`'s JSON-Schema
 * via the `definition` "SetupTask".
 */
export interface SetupTask {
  id: string;
  /**
   * setup の項目（venv・voice・premiere・config・update）
   */
  item: string;
  status: SetupTaskStatus;
  /**
   * 進み具合の文（新しいものが後。長ければ前を捨てる）
   */
  lines: string[];
  /**
   * 終わったときの文（成功・失敗の理由）
   */
  message: string;
  started: IsoTime;
  finished: IsoTime | null;
  /**
   * 終わった後に本体が起動し直す（新しいコード・設定にするため）
   */
  restart: boolean;
}
/**
 * GET /api/service/setup の返事：いま・最後の準備（まだ無ければ task は null）
 *
 * This interface was referenced by `MovieEditerSchema`'s JSON-Schema
 * via the `definition` "SetupState".
 */
export interface SetupState {
  task: SetupTask | null;
}
