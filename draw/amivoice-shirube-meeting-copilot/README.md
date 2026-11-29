# 記事「amivoice-shirube-meeting-copilot」の線画

`figs.html` に、rough.js で描いた図が 9 枚入っています。ブラウザで開けばそのまま見られます。

PNG にするとき（Edge と playwright-core が要ります）:

    npm i playwright-core
    node render-figs.mjs ../../images/amivoice-shirube-meeting-copilot

図の ID を続けて書くと、その図だけを書き出します（例: `node render-figs.mjs 出力先 fig-timeline`）。
