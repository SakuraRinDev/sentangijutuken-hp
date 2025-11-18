'use client';

import { motion } from 'framer-motion';

export default function Home() {
  const fadeInUp = {
    initial: { opacity: 0, y: 60 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, ease: [0.6, -0.05, 0.01, 0.99] }
  };

  const staggerContainer = {
    animate: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center px-6 py-20 bg-gradient-to-b from-white to-gray-50">
        <motion.div
          className="max-w-6xl mx-auto text-center"
          initial="initial"
          animate="animate"
          variants={staggerContainer}
        >
          <motion.h1
            className="text-6xl md:text-8xl font-bold mb-8 tracking-tight text-black"
            variants={fadeInUp}
          >
            日本最大級の
            <br />
            AIコミュニティ
          </motion.h1>

          <motion.p
            className="text-xl md:text-2xl text-gray-700 mb-12 leading-relaxed max-w-4xl mx-auto"
            variants={fadeInUp}
          >
            私たちは、日本最大級のAIコミュニティとして、
            <br />
            <span className="font-semibold text-black">6,000人超のメンバー</span>と、<span className="font-semibold text-black">月間3,000件以上のやり取り</span>
            <br />
            毎月のオフラインイベント、ラジオなどから生まれる最新のAI情報・知見を共有しています。
          </motion.p>

          <motion.p
            className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto"
            variants={fadeInUp}
          >
            現場で使えるAI活用から、最先端の研究・スタートアップ動向まで、
            <br />
            「今、本当に役に立つAI」をテーマに日々議論が交わされています。
          </motion.p>

          <motion.div
            className="mt-16 flex flex-col sm:flex-row gap-4 justify-center"
            variants={fadeInUp}
          >
            <button className="px-10 py-4 bg-black text-white rounded-full text-lg font-semibold hover:bg-gray-800 transition-all duration-300 shadow-lg hover:shadow-xl">
              コミュニティに参加する
            </button>
            <button className="px-10 py-4 border-2 border-black text-black rounded-full text-lg font-semibold hover:bg-black hover:text-white transition-all duration-300">
              詳しく見る
            </button>
          </motion.div>
        </motion.div>
      </section>

      {/* Stats Section */}
      <section className="py-20 px-6 bg-white">
        <motion.div
          className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12"
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
        >
          <motion.div className="text-center" variants={fadeInUp}>
            <div className="text-6xl font-bold mb-4 text-black">6,000+</div>
            <div className="text-xl text-gray-600">コミュニティメンバー</div>
          </motion.div>
          <motion.div className="text-center" variants={fadeInUp}>
            <div className="text-6xl font-bold mb-4 text-black">3,000+</div>
            <div className="text-xl text-gray-600">月間メッセージ数</div>
          </motion.div>
          <motion.div className="text-center" variants={fadeInUp}>
            <div className="text-6xl font-bold mb-4 text-black">30名</div>
            <div className="text-xl text-gray-600">毎月のイベント定員</div>
          </motion.div>
        </motion.div>
      </section>

      {/* Features Section */}
      <section className="py-32 px-6 bg-gray-50">
        <motion.div
          className="max-w-6xl mx-auto"
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
        >
          <motion.h2
            className="text-5xl md:text-6xl font-bold mb-20 text-center text-black"
            variants={fadeInUp}
          >
            コミュニティの特徴・実績
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <motion.div
              className="bg-white p-10 rounded-3xl shadow-sm hover:shadow-xl transition-shadow duration-300"
              variants={fadeInUp}
            >
              <h3 className="text-2xl font-bold mb-4 text-black">ラジオ番組・イベント</h3>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-start">
                  <span className="mr-2">•</span>
                  <span>ラジオ番組への出演</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2">•</span>
                  <span>ABEJA 研究室長・藤本氏 など、第一線で活躍するゲストが参加</span>
                </li>
              </ul>
            </motion.div>

            <motion.div
              className="bg-white p-10 rounded-3xl shadow-sm hover:shadow-xl transition-shadow duration-300"
              variants={fadeInUp}
            >
              <h3 className="text-2xl font-bold mb-4 text-black">国内初コラボ</h3>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-start">
                  <span className="mr-2">•</span>
                  <span>動画生成AI「Vidu」とのコラボイベント</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2">•</span>
                  <span>モーションキャプチャ「Manus」とのコラボ</span>
                </li>
              </ul>
            </motion.div>

            <motion.div
              className="bg-white p-10 rounded-3xl shadow-sm hover:shadow-xl transition-shadow duration-300"
              variants={fadeInUp}
            >
              <h3 className="text-2xl font-bold mb-4 text-black">コミュニティ連携</h3>
              <p className="text-gray-700">
                国内最大級コミュニティ「AI駆動開発」との共同イベントも開催
              </p>
            </motion.div>

            <motion.div
              className="bg-white p-10 rounded-3xl shadow-sm hover:shadow-xl transition-shadow duration-300"
              variants={fadeInUp}
            >
              <h3 className="text-2xl font-bold mb-4 text-black">活発な情報共有</h3>
              <p className="text-gray-700">
                コミュニティ内の月間メッセージ数は <span className="font-semibold text-black">3,000件以上</span>
                <br />
                新しいサービスや論文、事例がリアルタイムで共有される「情報のハブ」として機能
              </p>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* Events Section */}
      <section className="py-32 px-6 bg-white">
        <motion.div
          className="max-w-6xl mx-auto"
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
        >
          <motion.h2
            className="text-5xl md:text-6xl font-bold mb-20 text-center text-black"
            variants={fadeInUp}
          >
            定期イベント
          </motion.h2>

          <motion.div
            className="bg-gradient-to-br from-gray-900 to-black text-white p-12 md:p-16 rounded-3xl"
            variants={fadeInUp}
          >
            <div className="mb-8">
              <span className="text-sm uppercase tracking-wider text-gray-400">毎月開催</span>
              <h3 className="text-3xl md:text-4xl font-bold mt-2">Monthly AI Meetup</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
              <div>
                <h4 className="text-xl font-semibold mb-3 text-gray-300">会場</h4>
                <p className="text-2xl font-bold">NTT西日本 quintbridge</p>
                <p className="text-gray-400 mt-1">（クイントブリッジ）</p>
              </div>
              <div>
                <h4 className="text-xl font-semibold mb-3 text-gray-300">形式</h4>
                <p className="text-lg">勉強会 / LT会 / ハンズオン など</p>
              </div>
            </div>

            <div className="bg-white/10 backdrop-blur-sm p-6 rounded-2xl">
              <p className="text-xl">
                <span className="font-bold text-2xl">定員：毎回30名</span>
                <br />
                <span className="text-gray-300 mt-2 inline-block">毎回すぐに満席になる人気イベント</span>
              </p>
            </div>

            <p className="mt-10 text-lg text-gray-300 leading-relaxed">
              オンラインだけでなく、オフラインでのリアルなつながりを重視し、
              <br />
              登壇・交流・もくもく会など、多様なスタイルでAI人材同士のネットワークを育てています。
            </p>
          </motion.div>
        </motion.div>
      </section>

      {/* Leader Section */}
      <section className="py-32 px-6 bg-gray-50">
        <motion.div
          className="max-w-6xl mx-auto"
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
        >
          <motion.h2
            className="text-5xl md:text-6xl font-bold mb-20 text-center text-black"
            variants={fadeInUp}
          >
            リーダー紹介
          </motion.h2>

          <motion.div
            className="bg-white p-12 md:p-16 rounded-3xl shadow-sm"
            variants={fadeInUp}
          >
            <div className="flex flex-col md:flex-row items-start gap-12">
              <div className="w-48 h-48 bg-gradient-to-br from-gray-800 to-gray-600 rounded-3xl flex-shrink-0 flex items-center justify-center">
                <span className="text-white text-6xl font-bold">徳永</span>
              </div>

              <div className="flex-1">
                <h3 className="text-3xl font-bold mb-2 text-black">徳永</h3>
                <p className="text-xl text-gray-600 mb-8">コミュニティリーダー / 元ソフトバンク エンジニア</p>

                <div className="space-y-6 text-gray-700">
                  <div>
                    <h4 className="font-semibold text-black text-lg mb-2">主な実績</h4>
                    <ul className="space-y-2">
                      <li className="flex items-start">
                        <span className="mr-2 text-black">•</span>
                        <span>大阪・関西万博で「2番人気パビリオン」と言われる石黒浩氏のパビリオンにおける「マツコロイド」のアプリケーション開発・合成音声部分を担当</span>
                      </li>
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-semibold text-black text-lg mb-2">SNS発信</h4>
                    <p>SNS総フォロワー数は <span className="font-bold text-black text-xl">約10万人</span></p>
                    <p className="text-sm text-gray-600 mt-1">X・YouTubeなどで、AIやデジタルに関する情報発信を継続</p>
                  </div>

                  <div>
                    <h4 className="font-semibold text-black text-lg mb-2">講演・登壇実績</h4>
                    <ul className="space-y-1">
                      <li className="flex items-start">
                        <span className="mr-2 text-black">•</span>
                        <span>デジタル行政関連のAI講演</span>
                      </li>
                      <li className="flex items-start">
                        <span className="mr-2 text-black">•</span>
                        <span>吹田青年会議所</span>
                      </li>
                      <li className="flex items-start">
                        <span className="mr-2 text-black">•</span>
                        <span>神戸電子専門学校</span>
                      </li>
                      <li className="flex items-start">
                        <span className="mr-2 text-black">•</span>
                        <span>など、自治体・教育機関・企業向けに多数</span>
                      </li>
                    </ul>
                  </div>

                  <p className="italic pt-4 border-t border-gray-200">
                    現場での開発経験・SNSでの発信力・コミュニティ運営力を掛け合わせ、
                    「学び」と「実践」をつなぐ場づくりを続けています。
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* Benefits Section */}
      <section className="py-32 px-6 bg-white">
        <motion.div
          className="max-w-6xl mx-auto"
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
        >
          <motion.h2
            className="text-5xl md:text-6xl font-bold mb-20 text-center text-black"
            variants={fadeInUp}
          >
            コミュニティで得られるもの
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div
              className="bg-gradient-to-br from-gray-50 to-white p-10 rounded-3xl border border-gray-200 hover:border-black transition-all duration-300"
              variants={fadeInUp}
            >
              <div className="text-5xl mb-6">📚</div>
              <h3 className="text-2xl font-bold mb-4 text-black">最新情報へのアクセス</h3>
              <p className="text-gray-700">
                日本最大級クラスのAIコミュニティならではの最新情報に即座にアクセス
              </p>
            </motion.div>

            <motion.div
              className="bg-gradient-to-br from-gray-50 to-white p-10 rounded-3xl border border-gray-200 hover:border-black transition-all duration-300"
              variants={fadeInUp}
            >
              <div className="text-5xl mb-6">🤝</div>
              <h3 className="text-2xl font-bold mb-4 text-black">多様なネットワーク</h3>
              <p className="text-gray-700">
                研究者・エンジニア・起業家・行政・学生など、多様なメンバーとのネットワーク
              </p>
            </motion.div>

            <motion.div
              className="bg-gradient-to-br from-gray-50 to-white p-10 rounded-3xl border border-gray-200 hover:border-black transition-all duration-300"
              variants={fadeInUp}
            >
              <div className="text-5xl mb-6">🚀</div>
              <h3 className="text-2xl font-bold mb-4 text-black">実践的な学びの機会</h3>
              <p className="text-gray-700">
                毎月のイベントやコラボ企画を通じた実践的な学びとアウトプットの機会
              </p>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* Company Section */}
      <section className="py-32 px-6 bg-gray-900 text-white">
        <motion.div
          className="max-w-6xl mx-auto"
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
        >
          <motion.h2
            className="text-5xl md:text-6xl font-bold mb-12 text-center"
            variants={fadeInUp}
          >
            運営会社
          </motion.h2>

          <motion.div
            className="text-center mb-20"
            variants={fadeInUp}
          >
            <h3 className="text-4xl font-bold mb-6">株式会社Sakura Rin</h3>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              本コミュニティの全体運営は、AIとR＆D領域を専門とする株式会社Sakura Rinが担っています。
            </p>
          </motion.div>

          <motion.div className="mb-16" variants={fadeInUp}>
            <div className="bg-white/5 backdrop-blur-sm p-8 rounded-3xl border border-white/10">
              <ul className="space-y-4 text-gray-300">
                <li className="flex items-start">
                  <span className="mr-3 text-white">•</span>
                  <span>大手企業のR＆Dプロジェクトを中心に、AI活用・業務DX・プロトタイピングに多数関与</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-3 text-white">•</span>
                  <span>大阪・関西万博で「2番人気パビリオン」と言われる石黒浩氏のパビリオンにおける「マツコロイド」のアプリケーション開発・合成音声部分を担当するなど、実運用レベルのAI・インタラクティブコンテンツに強み</span>
                </li>
              </ul>
            </div>
          </motion.div>

          <motion.div variants={fadeInUp}>
            <h3 className="text-3xl font-bold mb-12 text-center">コアメンバー</h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-white/5 backdrop-blur-sm p-8 rounded-3xl border border-white/10">
                <div className="w-24 h-24 bg-gradient-to-br from-blue-500 to-blue-700 rounded-2xl mb-6 flex items-center justify-center mx-auto">
                  <span className="text-2xl font-bold">徳永</span>
                </div>
                <h4 className="text-2xl font-bold mb-2 text-center">徳永</h4>
                <p className="text-sm text-gray-400 mb-4 text-center">コミュニティリーダー</p>
                <p className="text-gray-300 text-sm leading-relaxed">
                  本コミュニティリーダー。元ソフトバンクのエンジニアとして通信・ソフトウェア領域に従事し、現在はAI・デジタルプロジェクト全般のPM／アーキテクトを担当。
                </p>
              </div>

              <div className="bg-white/5 backdrop-blur-sm p-8 rounded-3xl border border-white/10">
                <div className="w-24 h-24 bg-gradient-to-br from-purple-500 to-purple-700 rounded-2xl mb-6 flex items-center justify-center mx-auto">
                  <span className="text-2xl font-bold">Maki</span>
                </div>
                <h4 className="text-2xl font-bold mb-2 text-center">Maki</h4>
                <p className="text-sm text-gray-400 mb-4 text-center">AI開発者 / インフルエンサー</p>
                <p className="text-gray-300 text-sm leading-relaxed mb-4">
                  AI系の開発者／発信者として活動。国内有数のAI開発系インフルエンサーであり、SNSフォロワーは約1.3万人。技術解説やハンズオン企画、開発者向けコンテンツを中心に担当。
                </p>
              </div>

              <div className="bg-white/5 backdrop-blur-sm p-8 rounded-3xl border border-white/10">
                <div className="w-24 h-24 bg-gradient-to-br from-green-500 to-green-700 rounded-2xl mb-6 flex items-center justify-center mx-auto">
                  <span className="text-2xl font-bold">古橋</span>
                </div>
                <h4 className="text-2xl font-bold mb-2 text-center">古橋</h4>
                <p className="text-sm text-gray-400 mb-4 text-center">自動運転エンジニア</p>
                <p className="text-gray-300 text-sm leading-relaxed">
                  Toyota系企業にて自動運転エンジニアを務める技術者。モビリティ×AI、リアルタイム制御領域からの知見をコミュニティにフィードバック。
                </p>
              </div>
            </div>
          </motion.div>

          <motion.p
            className="text-center text-xl text-gray-300 mt-16 max-w-3xl mx-auto"
            variants={fadeInUp}
          >
            Sakura Rinは、こうした実務エンジニア／発信者／コミュニティ運営者が集まり、
            <br />
            <span className="text-white font-semibold">「現場で使えるAIの知見を、コミュニティに循環させる」</span>
            <br />
            ことをミッションとして活動しています。
          </motion.p>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="bg-black text-white py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
            <div>
              <h4 className="text-2xl font-bold mb-4">AIコミュニティ</h4>
              <p className="text-gray-400">
                日本最大級のAIコミュニティで、
                <br />
                共に学び、成長しましょう。
              </p>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">リンク</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">参加方法</a></li>
                <li><a href="#" className="hover:text-white transition-colors">イベント情報</a></li>
                <li><a href="#" className="hover:text-white transition-colors">お問い合わせ</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">運営会社</h4>
              <p className="text-gray-400">
                株式会社Sakura Rin
                <br />
                <a href="#" className="hover:text-white transition-colors">公式サイト</a>
              </p>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-gray-500">
            <p>&copy; 2024 Sakura Rin Inc. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
