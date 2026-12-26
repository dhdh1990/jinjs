# jinjs 開発ガイド

Node.js 24、Python 3.12、uv、Chromium を使用。リポジトリ直下で実行します。

```sh
npm ci --prefer-offline --no-audit --no-fund
export UV_CACHE_DIR="$PWD/.cache/uv"
uv venv --allow-existing
uv pip sync services/requirements.txt
npm run dev
```

Web はポート 3000。別の端末で以下を実行します。

- `npm run mobile` で Expo を起動。端末と開発機のネットワーク接続が必要です。
- `npm run check` で両アプリの型を確認。Web の本番ビルドは `npm run build`。
- `packages/shared/index.ts` に両アプリの業務項目と切り替え処理があります。状態は画面内のみで、再読み込みすると初期化されます。
- `.venv/bin/python services/automation/report.py --test` で新しいブラウザーを開き、チェック操作を検証して初期一覧を CSV 出力します。別のブラウザーの操作結果は取得しません。Chromium がない場合は `.venv/bin/playwright install chromium` を実行します。
- `.venv/bin/python -m unittest services.ai.test_summary` で模擬応答をテストします。
- `echo '見積書を送付しました' | .venv/bin/python services/ai/summary.py` で送信内容を確認します。実際の要約には環境のシークレット OPENAI_API_KEY を設定し、末尾に `--send` を追加します。入力が OpenAI に送られ、利用料金が発生する場合があります。

## 任意の接続

Supabase を利用する場合は apps/web/.env.local に NEXT_PUBLIC_SUPABASE_URL と NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY を設定し、apps/web/lib/supabase.ts の関数を呼び出します。公開用キーのみ使用し、テーブルには RLS ポリシーを設定してください。認証と保存処理は未実装です。
Vercel での Web 公開時はルートを apps/web にし、ルート外の共有パッケージをビルド対象に含めてください。
