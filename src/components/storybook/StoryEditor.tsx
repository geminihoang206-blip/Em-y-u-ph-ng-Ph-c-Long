import React, { useState } from 'react';
import {
  CheckCircle2,
  Edit3,
  Eye,
  Plus,
  Save,
  Trash2,
  Upload,
} from 'lucide-react';
import { MODULES } from '../../data/curriculum';
import {
  ModuleId,
  SceneIllustrationPreset,
  StoryBookData,
  StorySceneData,
} from '../../types/education';
import { AudioButton } from '../AudioControls';
import { StorySceneIllustration } from './StorySceneIllustration';

interface StoryEditorProps {
  stories: StoryBookData[];
  onSaveStories: (stories: StoryBookData[]) => void;
}

const PRESET_LABELS: { value: SceneIllustrationPreset; label: string }[] = [
  { value: 'school-gate-morning', label: 'Cổng Trường Tiểu học Nguyễn Văn Bá' },
  { value: 'classroom-greeting', label: 'Phòng học lớp 1' },
  { value: 'school-break-play', label: 'Sân trường giờ ra chơi' },
  { value: 'watering-trees', label: 'Tưới cây xanh công viên' },
  { value: 'cleaning-together', label: 'Cùng nhau dọn rác phân loại' },
  { value: 'market-veggies', label: 'Chợ rau củ quả tươi' },
  { value: 'traffic-helmet', label: 'Đội mũ bảo hiểm an toàn' },
  { value: 'traffic-crosswalk', label: 'Qua đường vạch kẻ trắng' },
  { value: 'neighbor-helping', label: 'Giúp đỡ bà hàng xóm' },
  { value: 'celebration-phuoc-long', label: 'Khu phố Phước Long tươi đẹp' },
];

const createEmptyScene = (num: number): StorySceneData => ({
  id: `scene-${Date.now()}-${num}`,
  sceneNumber: num,
  title: `Cảnh ${num}`,
  narrative: '',
  dialogues: [{ speaker: 'Nam', text: '' }],
  illustrationPreset: 'explore-houses',
  mood: 'happy',
});

export const StoryEditor: React.FC<StoryEditorProps> = ({ stories, onSaveStories }) => {
  const [editingStoryId, setEditingStoryId] = useState<string | null>(null);
  const [title, setTitle] = useState('');
  const [topicId, setTopicId] = useState<ModuleId>('module-1');
  const [themeSummary, setThemeSummary] = useState('');
  const [educationalMessage, setEducationalMessage] = useState('');
  const [fullAudioUrl, setFullAudioUrl] = useState('');
  const [scenes, setScenes] = useState<StorySceneData[]>([
    createEmptyScene(1),
    createEmptyScene(2),
    createEmptyScene(3),
  ]);
  const [quizQuestion, setQuizQuestion] = useState('');
  const [quizCorrect, setQuizCorrect] = useState('');
  const [quizWrong, setQuizWrong] = useState('');
  const [previewOpen, setPreviewOpen] = useState(false);
  const [savedNotice, setSavedNotice] = useState('');

  const loadStoryForEdit = (story: StoryBookData) => {
    setEditingStoryId(story.id);
    setTitle(story.title);
    setTopicId(story.topicId);
    setThemeSummary(story.themeSummary);
    setEducationalMessage(story.educationalMessage);
    setFullAudioUrl(story.fullAudioUrl || '');
    setScenes(story.scenes.map((s) => ({ ...s, dialogues: [...s.dialogues] })));
    const firstQuiz = story.quiz[0];
    setQuizQuestion(firstQuiz?.question || '');
    setQuizCorrect(firstQuiz?.options[firstQuiz.correctIndex] || '');
    setQuizWrong(
      firstQuiz?.options.find((_, i) => i !== firstQuiz.correctIndex) || ''
    );
    setSavedNotice('');
    setPreviewOpen(false);
  };

  const resetEditor = () => {
    setEditingStoryId(null);
    setTitle('');
    setTopicId('module-1');
    setThemeSummary('');
    setEducationalMessage('');
    setFullAudioUrl('');
    setScenes([createEmptyScene(1), createEmptyScene(2), createEmptyScene(3)]);
    setQuizQuestion('');
    setQuizCorrect('');
    setQuizWrong('');
    setPreviewOpen(false);
  };

  const updateScene = (idx: number, patch: Partial<StorySceneData>) => {
    setScenes((prev) => prev.map((s, i) => (i === idx ? { ...s, ...patch } : s)));
  };

  const handleSceneImageUpload = (idx: number, e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        updateScene(idx, { customImageUrl: reader.result });
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !educationalMessage.trim()) return;

    const topicLabel =
      MODULES.find((m) => m.id === topicId)?.title || 'Phước Long quê em';

    const cleanedScenes: StorySceneData[] = scenes
      .filter((s) => s.narrative.trim() || s.title.trim())
      .map((s, idx) => ({
        ...s,
        sceneNumber: idx + 1,
        dialogues: s.dialogues.filter((d) => d.text.trim()),
      }));

    if (cleanedScenes.length === 0) return;

    const existing = stories.find((s) => s.id === editingStoryId);
    const quiz =
      quizQuestion.trim() && quizCorrect.trim()
        ? [
            {
              id: `q-custom-${Date.now()}`,
              type: 'choice' as const,
              question: quizQuestion.trim(),
              options: [
                quizCorrect.trim(),
                quizWrong.trim() || 'Không chú ý lắng nghe và làm theo',
              ],
              correctIndex: 0,
            },
          ]
        : existing?.quiz || [
            {
              id: `q-default-${Date.now()}`,
              type: 'choice' as const,
              question: `Bài học ý nghĩa của câu chuyện "${title.trim()}" là gì?`,
              options: [
                educationalMessage.trim(),
                'Không cần quan tâm đến bạn bè và khu phố',
              ],
              correctIndex: 0,
            },
          ];

    const newStory: StoryBookData = {
      id: editingStoryId || `story-custom-${Date.now()}`,
      title: title.trim().toUpperCase(),
      topicId,
      topicLabel,
      themeSummary: themeSummary.trim() || educationalMessage.trim(),
      coverPreset: cleanedScenes[0].illustrationPreset,
      coverImageUrl: cleanedScenes[0].customImageUrl,
      charactersIntro:
        'Bạn Nam, bạn Linh cùng thầy cô và gia đình tại phường Phước Long.',
      educationalMessage: educationalMessage.trim(),
      fullAudioUrl: fullAudioUrl.trim() || undefined,
      scenes: cleanedScenes,
      quiz,
      isCustom: true,
      createdAt: existing?.createdAt || new Date().toISOString().slice(0, 10),
    };

    if (editingStoryId) {
      onSaveStories(stories.map((s) => (s.id === editingStoryId ? newStory : s)));
      setSavedNotice('Đã lưu chỉnh sửa và xuất bản câu chuyện!');
    } else {
      onSaveStories([newStory, ...stories]);
      setSavedNotice('Đã xuất bản truyện mới vào Góc kể chuyện của bé!');
    }

    resetEditor();
  };

  return (
    <div className="space-y-6">
      {savedNotice && (
        <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-4 flex items-center gap-2.5 text-sm font-bold text-emerald-900">
          <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
          <span>{savedNotice}</span>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <form
          onSubmit={handleSave}
          className="lg:col-span-8 rounded-3xl bg-white border border-sky-200 p-6 space-y-5"
        >
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-xl font-extrabold text-slate-900">
              {editingStoryId ? 'Chỉnh sửa truyện kể' : 'Soạn câu chuyện AI mới'}
            </h2>
            {editingStoryId && (
              <button
                type="button"
                onClick={resetEditor}
                className="text-xs font-bold text-slate-500 hover:text-slate-900 cursor-pointer"
              >
                Tạo truyện mới
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="block text-sm font-bold text-slate-800">Tên câu chuyện *</label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Ví dụ: CHIẾC MŨ BẢO HIỂM CỦA BÉ"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm outline-none focus:border-sky-500"
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-sm font-bold text-slate-800">Chủ đề giáo dục</label>
              <select
                value={topicId}
                onChange={(e) => setTopicId(e.target.value as ModuleId)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm bg-white outline-none"
              >
                {MODULES.map((m) => (
                  <option key={m.id} value={m.id}>
                    Chủ đề {m.order}: {m.title}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="block text-sm font-bold text-slate-800">Tóm tắt ngắn</label>
              <input
                type="text"
                value={themeSummary}
                onChange={(e) => setThemeSummary(e.target.value)}
                placeholder="Nội dung chính của câu chuyện..."
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm outline-none"
              />
            </div>
            <div className="space-y-1.5">
              <label className="block text-sm font-bold text-slate-800">
                Link file âm thanh kể chuyện (MP3, tùy chọn)
              </label>
              <input
                type="url"
                value={fullAudioUrl}
                onChange={(e) => setFullAudioUrl(e.target.value)}
                placeholder="https://... (để trống nếu dùng giọng đọc tự động)"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm outline-none"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="block text-sm font-bold text-slate-800">
              Bài học giáo dục cuối truyện *
            </label>
            <input
              type="text"
              required
              value={educationalMessage}
              onChange={(e) => setEducationalMessage(e.target.value)}
              placeholder="Ví dụ: Luôn đội mũ bảo hiểm cài quai chắc chắn khi ngồi xe máy."
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm outline-none"
            />
          </div>

          {/* Scenes Division */}
          <div className="space-y-4 pt-2 border-t border-slate-100">
            <div className="flex items-center justify-between">
              <h3 className="font-extrabold text-base text-slate-900">
                Các cảnh trong truyện ({scenes.length} tranh)
              </h3>
              <button
                type="button"
                onClick={() => setScenes((prev) => [...prev, createEmptyScene(prev.length + 1)])}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-sky-50 hover:bg-sky-100 text-sky-800 text-xs font-bold border border-sky-200 cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>Thêm tranh</span>
              </button>
            </div>

            {scenes.map((scene, idx) => (
              <div
                key={scene.id}
                className="rounded-2xl bg-slate-50 border border-slate-200 p-4 space-y-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-extrabold text-sky-700 uppercase">
                    Tranh {idx + 1}
                  </span>
                  {scenes.length > 1 && (
                    <button
                      type="button"
                      onClick={() =>
                        setScenes((prev) => prev.filter((_, i) => i !== idx))
                      }
                      className="text-xs font-bold text-rose-600 hover:underline flex items-center gap-1 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Xóa tranh</span>
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    value={scene.title}
                    onChange={(e) => updateScene(idx, { title: e.target.value })}
                    placeholder="Tiêu đề cảnh..."
                    className="px-3 py-2 rounded-xl border border-slate-200 bg-white text-sm outline-none"
                  />
                  <select
                    value={scene.illustrationPreset}
                    onChange={(e) =>
                      updateScene(idx, {
                        illustrationPreset: e.target.value as SceneIllustrationPreset,
                      })
                    }
                    className="px-3 py-2 rounded-xl border border-slate-200 bg-white text-sm outline-none"
                  >
                    {PRESET_LABELS.map((p) => (
                      <option key={p.value} value={p.value}>
                        Minh họa: {p.label}
                      </option>
                    ))}
                  </select>
                </div>

                <textarea
                  rows={2}
                  value={scene.narrative}
                  onChange={(e) => updateScene(idx, { narrative: e.target.value })}
                  placeholder="Lời kể ngắn dễ hiểu cho học sinh lớp 1 (20–50 chữ)..."
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-sm outline-none"
                />

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <select
                    value={scene.dialogues[0]?.speaker || 'Nam'}
                    onChange={(e) =>
                      updateScene(idx, {
                        dialogues: [
                          {
                            speaker: e.target.value as StorySceneData['dialogues'][0]['speaker'],
                            text: scene.dialogues[0]?.text || '',
                          },
                        ],
                      })
                    }
                    className="px-3 py-2 rounded-xl border border-slate-200 bg-white text-sm outline-none"
                  >
                    <option value="Nam">Nam nói</option>
                    <option value="Linh">Linh nói</option>
                    <option value="Cô giáo">Cô giáo nói</option>
                    <option value="Mẹ">Mẹ nói</option>
                    <option value="Ba">Ba nói</option>
                    <option value="Bà hàng xóm">Bà hàng xóm nói</option>
                  </select>
                  <input
                    type="text"
                    value={scene.dialogues[0]?.text || ''}
                    onChange={(e) =>
                      updateScene(idx, {
                        dialogues: [
                          {
                            speaker: scene.dialogues[0]?.speaker || 'Nam',
                            text: e.target.value,
                          },
                        ],
                      })
                    }
                    placeholder="Lời thoại nhân vật (tùy chọn)..."
                    className="sm:col-span-2 px-3 py-2 rounded-xl border border-slate-200 bg-white text-sm outline-none"
                  />
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-slate-200 text-xs font-bold text-slate-700 cursor-pointer hover:bg-sky-50">
                    <Upload className="w-3.5 h-3.5" />
                    <span>Tải ảnh riêng cho tranh</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleSceneImageUpload(idx, e)}
                      className="sr-only"
                    />
                  </label>
                  <AudioButton
                    text={`${scene.title}. ${scene.narrative} ${
                      scene.dialogues[0]?.text ? `${scene.dialogues[0].speaker} nói: ${scene.dialogues[0].text}` : ''
                    }`}
                    trackId={`editor-preview-${idx}`}
                    label="Nghe thử cảnh này"
                    size="sm"
                    variant="soft"
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Optional Comprehension Question */}
          <div className="rounded-2xl bg-amber-50 border border-amber-200 p-4 space-y-2.5">
            <p className="text-sm font-extrabold text-amber-900">
              Câu hỏi hiểu truyện (tùy chọn)
            </p>
            <input
              type="text"
              value={quizQuestion}
              onChange={(e) => setQuizQuestion(e.target.value)}
              placeholder="Câu hỏi cho bé sau khi nghe xong truyện..."
              className="w-full px-3 py-2 rounded-xl border border-amber-200 bg-white text-sm outline-none"
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <input
                type="text"
                value={quizCorrect}
                onChange={(e) => setQuizCorrect(e.target.value)}
                placeholder="Đáp án đúng..."
                className="px-3 py-2 rounded-xl border border-emerald-200 bg-white text-sm outline-none"
              />
              <input
                type="text"
                value={quizWrong}
                onChange={(e) => setQuizWrong(e.target.value)}
                placeholder="Đáp án chưa đúng..."
                className="px-3 py-2 rounded-xl border border-rose-200 bg-white text-sm outline-none"
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => setPreviewOpen((v) => !v)}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-amber-100 hover:bg-amber-200 text-amber-950 font-extrabold text-sm cursor-pointer"
            >
              <Eye className="w-4 h-4" />
              <span>{previewOpen ? 'Ẩn xem trước' : 'Xem trước toàn bộ truyện'}</span>
            </button>
            <button
              type="submit"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-sky-600 hover:bg-sky-700 text-white font-extrabold text-sm cursor-pointer"
            >
              <Save className="w-4 h-4" />
              <span>Lưu & Xuất bản truyện</span>
            </button>
          </div>

          {previewOpen && (
            <div className="rounded-2xl border border-sky-300 bg-sky-50/70 p-4 space-y-4">
              <h4 className="font-extrabold text-lg text-slate-900">
                Xem trước: {title || 'Chưa đặt tên'}
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {scenes.map((sc, idx) => (
                  <div key={sc.id} className="rounded-xl bg-white border border-slate-200 p-3 space-y-2">
                    <p className="text-xs font-bold text-sky-700">
                      Tranh {idx + 1}: {sc.title}
                    </p>
                    <StorySceneIllustration
                      preset={sc.illustrationPreset}
                      customImageUrl={sc.customImageUrl}
                      title={sc.title}
                    />
                    <p className="text-xs text-slate-800">{sc.narrative}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </form>

        {/* Story List for Editing */}
        <div className="lg:col-span-4 rounded-3xl bg-white border border-slate-200 p-5 space-y-3">
          <h3 className="font-extrabold text-base text-slate-900">
            Kho truyện hiện có ({stories.length})
          </h3>
          <div className="space-y-2.5 max-h-[600px] overflow-y-auto pr-1">
            {stories.map((st) => (
              <div
                key={st.id}
                className="p-3 rounded-2xl border border-slate-200 flex items-center justify-between gap-2"
              >
                <div className="min-w-0">
                  <p className="text-[11px] font-bold text-sky-700 truncate">
                    {st.topicLabel} · {st.scenes.length} tranh
                  </p>
                  <p className="font-bold text-xs sm:text-sm text-slate-900 truncate">{st.title}</p>
                </div>
                <button
                  type="button"
                  onClick={() => loadStoryForEdit(st)}
                  aria-label={`Chỉnh sửa ${st.title}`}
                  className="p-2 rounded-xl bg-sky-50 hover:bg-sky-100 text-sky-700 cursor-pointer shrink-0"
                >
                  <Edit3 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
