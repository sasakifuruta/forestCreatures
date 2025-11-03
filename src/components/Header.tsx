import { Leaf, Plus } from 'lucide-react';

const Header = () => {
    return (
        <nav className="bg-white shadow-md sticky top-0 z-20">
            <div className="max-w-7xl mx-auto px-4">
                <div className="flex justify-between items-center py-4">
                    <div className="flex items-center gap-3">
                        <a href="/">
                            <div className="w-10 h-10 
                                          bg-gradient-to-r from-green-400 to-emerald-500 
                                          rounded-lg flex items-center justify-center">
                                <Leaf className="text-white" size={20} />
                            </div>
                        </a>

                        <a href="/add">
                            <button className="w-10 h-10 
                                             bg-gradient-to-r from-green-400 to-emerald-500 
                                             rounded-lg flex items-center justify-center">
                                <Plus className="text-white" size={20} />
                            </button>
                        </a>
                    </div>
                    <div className="flex items-center gap-2">
                        <a href="/Members">
                            <button className="px-4 py-2 text-green-700 rounded-lg">
                                メンバー管理
                            </button>
                        </a>

                        <button className="px-4 py-2 text-green-700 rounded-lg">
                            ログアウト
                        </button>
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Header;