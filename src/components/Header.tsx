import { Leaf, Plus } from 'lucide-react';
import { useCallback, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { signOut } from 'firebase/auth';
import { auth } from '../firebase';

const Header = () => {
    const navigate = useNavigate();
    const [isModalOpen, setIsModalOpen] = useState(false);

    const handleOpen = useCallback(() => setIsModalOpen(true), []);
    const handleCancel = useCallback(() => setIsModalOpen(false), []);

    const handleLogout = useCallback(async () => {
        try {
            await signOut(auth);
            setIsModalOpen(false);
            navigate('/');
        } catch (error) {
            console.error('Failed to sign out', error);
            alert('ログアウトに失敗しました。時間をおいて再度お試しください。');
        }
    }, [navigate]);

    return (
        <>
        <nav className="bg-white shadow-md sticky top-0 z-20">
            <div className="max-w-7xl mx-auto px-4">
                <div className="flex justify-between items-center py-4">
                    <div className="flex items-center gap-3">
                        <a href="/">
                            <div className="w-10 h-10 bg-gradient-to-r from-green-400 to-emerald-500 rounded-lg flex items-center justify-center">
                                <Leaf className="text-white" size={20} />
                            </div>
                        </a>

                        <a href="/add">
                            <button className="w-10 h-10 bg-gradient-to-r from-green-400 to-emerald-500 rounded-lg flex items-center justify-center">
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

                        <button onClick={handleOpen} className="px-4 py-2 text-green-700 rounded-lg">
                            ログアウト
                        </button>
                    </div>
                </div>
            </div>
        </nav>

        {isModalOpen && (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50 animate-fadeIn" onClick={handleCancel}>
              <div 
                className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden animate-slideUp"
                onClick={(e) => e.stopPropagation()}
              >

                <div className="p-6">
                  <p className="text-gray-700 text-lg mb-2">
                    ログアウトしますか？
                  </p>
                  <p className="text-gray-500 text-sm">
                    再度ログインが必要になります。
                  </p>
                </div>

                <div className="flex gap-3 p-6 pt-0">
                  <button
                    onClick={handleCancel}
                    className="flex-1 px-6 py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl font-semibold transition-colors"
                  >
                    キャンセル
                  </button>
                  <button
                    onClick={handleLogout}
                    className="flex-1 px-6 py-3 bg-green-500
                    hover:bg-green-600 text-white rounded-xl font-semibold 
                    transition-all shadow-lg hover:shadow-xl"
                  >
                    ログアウト
                  </button>
                </div>
              </div>
            </div>
        )}
        </>
    );
};

export default Header;