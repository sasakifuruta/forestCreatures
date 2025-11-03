import Header from "../../components/Header";
import { Save,Upload, Camera, Tag } from 'lucide-react';


const Edit = () => (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100">
        <Header/>

        <div className="max-w-4xl mx-auto px-4 py-6">
            <div className="bg-white rounded-2xl shadow-lg p-8">
                <div className="mb-8">
                    <h2 className="text-2xl font-bold text-gray-800 mb-2">🌿 新しい生き物を登録</h2>
                    <p className="text-gray-600">発見した動植物の情報を詳しく記録しましょう</p>
                </div>

                <form className="space-y-8">
                    <section>
                        <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
                            <Tag className="mr-2" size={20} />
                            基本情報
                        </h3>
                        <div className="grid md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">名前（和名）</label>
                                <input
                                    type="text"
                                    placeholder="例: カワセミ"
                                    className="w-full px-4 py-3 border border-gray-300 rounded-xl 
                                             focus:outline-none focus:ring-2 focus:ring-green-400"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">学名</label>
                                <input
                                    type="text"
                                    placeholder="例: Alcedo atthis"
                                    className="w-full px-4 py-3 border border-gray-300 rounded-xl 
                                             focus:outline-none focus:ring-2 focus:ring-green-400"
                                />
                            </div>
                        </div>
                    </section>

                    <section>
                        <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
                            <Camera className="mr-2" size={20} />
                            写真
                        </h3>
                        <div className="border-2 border-dashed border-gray-300 rounded-xl p-8 
                                      text-center hover:border-green-400 transition-colors cursor-pointer">
                            <Upload size={48} className="mx-auto text-gray-400 mb-4" />
                            <p className="text-lg font-medium text-gray-600 mb-2">
                                写真をアップロード
                            </p>
                            <p className="text-sm text-gray-500 mb-4">
                                クリックまたはドラッグ＆ドロップで写真を追加
                            </p>
                            <button 
                                type="button" 
                                className="px-6 py-2 bg-green-500 hover:bg-green-600 
                                         text-white rounded-lg font-medium"
                            >
                                ファイルを選択
                            </button>
                        </div>
                    </section>

                    <div className="flex justify-end gap-4 pt-6 border-t border-gray-200">
                        <button
                            type="button"
                            onClick={() => setCurrentScreen('search-results')}
                            className="px-6 py-3 border border-gray-300 text-gray-700 rounded-xl 
                                     hover:bg-gray-50 font-medium"
                        >
                            キャンセル
                        </button>
                        <button
                            type="submit"
                            className="px-8 py-3 bg-green-500 hover:bg-green-600 
                                     text-white rounded-xl font-medium"
                        >
                            <Save className="inline mr-2" size={18} />
                            登録する
                        </button>
                    </div>
                </form>
            </div>
        </div>
    </div>
);            


export default Edit;