import type { PricingData } from "../types";

// Listino del 22/10/2026 coi nomi della tavola «I piani di Fluera» (26/10):
// Fluera (gratis), Fluera Ovunque, Fluera Mentore, Fluera Ovunque + Mentore,
// tradotti in ogni lingua con le stesse parole dell’app (ARB del motore).
// `public_truth_gate.dart` lega prezzi e periodi a FlueraPricing per `id`, e
// i nomi a `abbonamenti_piano*` della stessa lingua.

const data: PricingData = {
  tiers: [
    {
      id: "free",
      name: "Stilera",
      price: "€0",
      period: "ずっと無料",
      tagline:
        "canvas のすべて、復習、コース。サブスクリプション不要、期限もありません。",
      features: [
        "無限の canvas と手書き",
        "復習、コース、すべてのブラシ、書き出し",
        "最初の1か月はメンターを試せます",
        "すべてのデバイスで同じ 500 MB（音声なし）",
        "オフラインでも使えます。canvas はデバイスに残ります",
      ],
      cta: { label: "無料で始める", href: "/beta" },
      highlighted: false,
    },
    {
      id: "cloud",
      name: "Stilera どこでも",
      price: "€29.99",
      period: "年額 · 年額のみ · 60 GB は €44.99 / 年",
      tagline:
        "スマホ、タブレット、パソコンですべてを。容量を気にせずに。",
      features: [
        "無料の 500 MB の代わりに 20 GB",
        "録音した講義を、音声ごとすべてのデバイスで",
        "キャンバスを共有して一緒に書く",
        "やめても6か月はすべてダウンロードできます。インクはずっと残ります。",
        "学習機能は増えません。すべて無料版にあります",
      ],
      cta: { label: "どこでもを選ぶ", href: "/beta" },
      highlighted: false,
    },
    {
      id: "ia",
      name: "Stilera メンター",
      price: "€9.99",
      period: "月額 · €84.99 / 年（€34.89 お得）",
      tagline:
        "あなたのノートを読んだチューター。毎月の利用枠はいつでもパーセントで表示。",
      features: [
        "書いた内容について質問します",
        "口頭試験をして、足りないところを教えます",
        "書いた概念ごとにタイトルを付けます",
        "手書きの数式を編集できる数式にします",
        "毎月の利用枠。いつでもパーセントで表示",
        "最初の14日間は無料",
      ],
      cta: { label: "メンターを試す", href: "/beta" },
      highlighted: false,
    },
    {
      id: "cloud_ia",
      name: "Stilera どこでも + メンター",
      price: "€99.99",
      period: "年額 · 別々に買うより €14.99 お得 · 60 GB なら €119.99 / 年",
      tagline:
        "Fluera のすべてを、すべてのデバイスで、チューターと一緒に。おすすめのプラン。",
      features: [
        "どこでものすべて：20 GB と音声付きの講義",
        "メンターのすべて：質問、試験、タイトル、数式",
        "毎月の利用枠。いつでもパーセントで表示",
        "年額のみ",
      ],
      cta: { label: "どこでも + メンターを選ぶ", href: "/beta" },
      highlighted: true,
      badge: "おすすめ",
    },
  ],
  faq: [
    {
      q: "メンターの残りはどこで見られますか?",
      a: "アプリでいつでも。カウンターが、今月のメンターの利用枠の残りをパーセントで、補充日（毎月1日）と、今のペースでいつまで足りるかと一緒に表示します。隠れた上限も、頭で換算するクレジットもありません。見えているものがすべてです。",
    },
    {
      q: "今月のメンターを使い切ったら?",
      a: "復習、コース、ノートはメンターがなくてもいつでも使えます。メンターは毎月1日に戻ります。それより前に必要なら、アプリで試験リザーブをオンにするか、少し追加できます。",
    },
    {
      q: "一度買えば、すべてのデバイスで使えますか?",
      a: "はい。スマートフォンまたはタブレットの Fluera アプリから App Store または Google Play で登録し、ストアのアカウントに登録済みの支払い方法でお支払いいただきます。その後は、同じアカウントでサインインしたすべてのデバイス（パソコンを含む）でプランをご利用いただけます。",
    },
    {
      q: "どこでもは、もうデバイス間で使えますか?",
      a: "はい。どこでもなら、canvas はスマホ、タブレット、パソコンで同じです。ひとつで書いたものが、ほかでも見られます。オフラインでもデバイス上でそのまま使えます。",
    },
    {
      q: "無料体験はありますか?",
      a: "はい。14日間無料、メンターのみです。体験期間が終わる前なら、ストアからいつでも解約できます。無料の Fluera に期限はなく、支払いも求めません。",
    },
    {
      q: "解約したら canvas はどうなりますか?",
      a: "デバイスにそのまま残ります。canvas、復習、コース、ブラシ、書き出しは無料で使い続けられます。どこでもを使っていた場合は、6か月の間にすべてダウンロードでき、インクはずっと残ります。あなたが操作しない限り、何も削除されません。",
    },
    {
      q: "返金ポリシーは?",
      a: "返金・解約条件はストアと購入経路によって異なります。適用されるポリシーは確定前に表示されます。サポートが必要な場合は、登録したアドレスから support@fluera.dev へご連絡ください。",
    },
    {
      q: "Team または Education プランは?",
      a: "フェーズ2 で登場予定(共有ワークスペース、管理ダッシュボード、SSO)。興味があれば support@fluera.dev へメール — 最初の design partner と一緒にロードマップを構築中です。",
    },
  ],
};

export default data;
