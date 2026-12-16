import React, { useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  Edit3,
  MapPin,
  Plus,
  RotateCcw,
  Search,
  Trash2,
  Upload,
} from 'lucide-react';
import { MODULES, SCHOOL_NAME } from '../data/curriculum';
import {
  LearningResource,
  MapLocationNode,
  ModuleId,
  ResourceCategory,
  StoryBookData,
} from '../types/education';
import { SafeImage } from './Illustrations';
import { StoryEditor } from './storybook/StoryEditor';

const RESOURCE_CATEGORIES: ResourceCategory[] = [
  'Hình ảnh địa phương',
  'Video khám phá',
  'Truyện tranh AI',
  'Trò chơi tương tác',
  'Phiếu học tập',
  'Tài liệu dành cho giáo viên',
];

interface TeacherDashboardProps {
  resources: LearningResource[];
  mapNodes: MapLocationNode[];
  stories: StoryBookData[];
  onSaveResources: (resources: LearningResource[]) => void;
  onSaveMapNodes: (nodes: MapLocationNode[]) => void;
  onSaveStories: (stories: StoryBookData[]) => void;
  onResetDemoData: () => void;
}

export const TeacherDashboard: React.FC<TeacherDashboardProps> = ({
  resources,
  mapNodes,
  stories,
  onSaveResources,
  onSaveMapNodes,
  onSaveStories,
  onResetDemoData,
}) => {
  const [activeTab, setActiveTab] = useState<'resources' | 'stories'>('resources');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<ResourceCategory>('Hình ảnh địa phương');
  const [topicId, setTopicId] = useState<ModuleId | 'general'>('module-1');
  const [description, setDescription] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [mediaUrl, setMediaUrl] = useState('');
  const [content, setContent] = useState('');

  const [searchQuery, setSearchQuery] = useState('');
  const [filterTopic, setFilterTopic] = useState<string>('all');
  const [statusMessage, setStatusMessage] = useState('');

  // Map image updater state
  const [selectedMapId, setSelectedMapId] = useState<string>(mapNodes[0]?.id || 'map-school');
  const [mapImageInput, setMapImageInput] = useState('');
  const [mapVideoInput, setMapVideoInput] = useState('');

  const getTopicLabel = (id: ModuleId | 'general') => {
    if (id === 'general') return 'Tài liệu chung';
    return MODULES.find((m) => m.id === id)?.title || 'Phước Long quê em';
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>, target: 'resource' | 'map') => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        if (target === 'resource') {
          setImageUrl(reader.result);
        } else {
          setMapImageInput(reader.result);
        }
      }
    };
    reader.readAsDataURL(file);
  };

  const resetForm = () => {
    setEditingId(null);
    setTitle('');
    setCategory('Hình ảnh địa phương');
    setTopicId('module-1');
    setDescription('');
    setImageUrl('');
    setMediaUrl('');
    setContent('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !description.trim()) return;

    const newEntry: LearningResource = {
      id: editingId || `res-${Date.now()}`,
      title: title.trim(),
      category,
      topicId,
      topicLabel: getTopicLabel(topicId),
      description: description.trim(),
      imageUrl: imageUrl.trim() || undefined,
      mediaUrl: mediaUrl.trim() || undefined,
      content: content.trim() || undefined,
      isPlaceholder: !mediaUrl.trim() && !imageUrl.trim() && !content.trim(),
      createdAt: new Date().toISOString().slice(0, 10),
    };

    if (editingId) {
      const updated = resources.map((r) => (r.id === editingId ? { ...r, ...newEntry } : r));
      onSaveResources(updated);
      setStatusMessage('Đã cập nhật học liệu thành công!');
    } else {
      onSaveResources([newEntry, ...resources]);
      setStatusMessage('Đã thêm học liệu mới vào thư viện!');
    }

    resetForm();
  };

  const startEdit = (res: LearningResource) => {
    setEditingId(res.id);
    setTitle(res.title);
    setCategory(res.category);
    setTopicId(res.topicId);
    setDescription(res.description);
    setImageUrl(res.imageUrl || '');
    setMediaUrl(res.mediaUrl || '');
    setContent(res.content || '');
    setStatusMessage('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = (id: string) => {
    onSaveResources(resources.filter((r) => r.id !== id));
    setStatusMessage('Đã xóa học liệu khỏi danh sách.');
  };

  const handleUpdateMapNode = (e: React.FormEvent) => {
    e.preventDefault();
    const updated = mapNodes.map((n) => {
      if (n.id !== selectedMapId) return n;
      return {
        ...n,
        imageUrl: mapImageInput.trim() || n.imageUrl,
        videoUrl: mapVideoInput.trim() || n.videoUrl,
        isIllustrative: mapImageInput.trim() ? false : n.isIllustrative,
        notice: mapImageInput.trim()
          ? 'Ảnh chụp thực tế do giáo viên cập nhật.'
          : n.notice,
      };
    });
    onSaveMapNodes(updated);
    setMapImageInput('');
    setMapVideoInput('');
    setStatusMessage('Đã cập nhật ảnh/video cho điểm trên Bản đồ Phước Long!');
  };

  const filteredResources = resources.filter((res) => {
    const matchTopic = filterTopic === 'all' || res.topicId === filterTopic;
    const q = searchQuery.trim().toLowerCase();
    const matchQuery =
      !q ||
      res.title.toLowerCase().includes(q) ||
      res.category.toLowerCase().includes(q) ||
      res.description.toLowerCase().includes(q);
    return matchTopic && matchQuery;
  });

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="rounded-3xl bg-white border border-sky-200 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold text-sky-700">
            {SCHOOL_NAME} · Khu vực quản lý dành cho giáo viên
          </p>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
            Góc giáo viên
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Thêm hoặc chỉnh sửa ảnh chụp địa phương, video YouTube, truyện tranh, phiếu học tập PDF
            (lưu cục bộ trên trình duyệt, sẵn sàng kết nối Firebase).
          </p>
        </div>

        <button
          type="button"
          onClick={onResetDemoData}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs sm:text-sm font-bold text-slate-700 whitespace-nowrap shrink-0 cursor-pointer"
        >
          <RotateCcw className="w-4 h-4" />
          <span>Khôi phục dữ liệu mẫu</span>
        </button>
      </div>

      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setActiveTab('resources')}
          className={`inline-flex items-center gap-2 px-5 py-3 rounded-2xl text-sm font-extrabold border transition-colors cursor-pointer ${
            activeTab === 'resources'
              ? 'bg-sky-600 text-white border-sky-600'
              : 'bg-white text-slate-700 border-slate-200 hover:bg-sky-50'
          }`}
        >
          <MapPin className="w-4 h-4" />
          <span>Quản lý học liệu & Bản đồ</span>
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('stories')}
          className={`inline-flex items-center gap-2 px-5 py-3 rounded-2xl text-sm font-extrabold border transition-colors cursor-pointer ${
            activeTab === 'stories'
              ? 'bg-sky-600 text-white border-sky-600'
              : 'bg-white text-slate-700 border-slate-200 hover:bg-sky-50'
          }`}
        >
          <BookOpen className="w-4 h-4" />
          <span>Soạn truyện kể AI ({stories.length} truyện)</span>
        </button>
      </div>

      {activeTab === 'stories' ? (
        <StoryEditor stories={stories} onSaveStories={onSaveStories} />
      ) : (
        <>
          {statusMessage && (
            <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-4 flex items-center gap-2.5 text-sm font-bold text-emerald-900">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
              <span>{statusMessage}</span>
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Form Add/Edit Learning Resource */}
        <form
          onSubmit={handleSubmit}
          className="lg:col-span-6 rounded-3xl bg-white border border-slate-200 p-6 space-y-4"
        >
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-extrabold text-slate-900">
              {editingId ? 'Chỉnh sửa học liệu' : 'Thêm học liệu mới'}
            </h2>
            {editingId && (
              <button
                type="button"
                onClick={resetForm}
                className="text-xs font-bold text-slate-500 hover:text-slate-900 cursor-pointer"
              >
                Hủy chỉnh sửa
              </button>
            )}
          </div>

          <div className="space-y-1.5">
            <label className="block text-sm font-bold text-slate-800">
              Tên học liệu *
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Ví dụ: Ảnh cổng Trường Tiểu học Nguyễn Văn Bá"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:border-sky-500 outline-none"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <label className="block text-sm font-bold text-slate-800">Danh mục</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as ResourceCategory)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm bg-white outline-none"
              >
                {RESOURCE_CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="block text-sm font-bold text-slate-800">Chủ đề bài học</label>
              <select
                value={topicId}
                onChange={(e) => setTopicId(e.target.value as ModuleId | 'general')}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm bg-white outline-none"
              >
                {MODULES.map((m) => (
                  <option key={m.id} value={m.id}>
                    Chủ đề {m.order}: {m.title}
                  </option>
                ))}
                <option value="general">Tài liệu chung</option>
              </select>
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="block text-sm font-bold text-slate-800">Mô tả ngắn *</label>
            <textarea
              required
              rows={2}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Giới thiệu ngắn gọn nội dung dành cho học sinh lớp 1..."
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:border-sky-500 outline-none"
            />
          </div>

          <div className="space-y-1.5">
            <label className="block text-sm font-bold text-slate-800">
              Hình ảnh minh họa / Ảnh chụp thực tế
            </label>
            <div className="flex flex-col sm:flex-row gap-2">
              <input
                type="text"
                value={imageUrl}
                onChange={(e) => setImageUrl(e.target.value)}
                placeholder="Dán đường dẫn ảnh hoặc tải ảnh từ máy tính..."
                className="flex-1 px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm outline-none"
              />
              <label className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-sky-50 hover:bg-sky-100 border border-sky-200 text-sky-800 text-xs font-bold cursor-pointer whitespace-nowrap">
                <Upload className="w-4 h-4" />
                <span>Tải ảnh lên</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleImageUpload(e, 'resource')}
                  className="sr-only"
                />
              </label>
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="block text-sm font-bold text-slate-800">
              Đường dẫn Video (YouTube) hoặc Tệp PDF
            </label>
            <input
              type="url"
              value={mediaUrl}
              onChange={(e) => setMediaUrl(e.target.value)}
              placeholder="https://www.youtube.com/watch?v=... hoặc link PDF"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm outline-none"
            />
          </div>

          <div className="space-y-1.5">
            <label className="block text-sm font-bold text-slate-800">
              Nội dung bài học / Phiếu bài tập / Lời thoại truyện tranh
            </label>
            <textarea
              rows={3}
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Nhập nội dung bài tập, hướng dẫn hoặc câu chuyện..."
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:border-sky-500 outline-none"
            />
          </div>

          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-2 py-3 px-5 rounded-2xl bg-sky-600 hover:bg-sky-700 text-white font-extrabold text-sm cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>{editingId ? 'Lưu thay đổi học liệu' : 'Thêm vào Thư viện học liệu'}</span>
          </button>
        </form>

        {/* Right Column: Update Map Location Media */}
        <div className="lg:col-span-6 space-y-6">
          <form
            onSubmit={handleUpdateMapNode}
            className="rounded-3xl bg-white border border-emerald-200 p-6 space-y-4"
          >
            <div className="flex items-center gap-2">
              <MapPin className="w-5 h-5 text-emerald-600" />
              <h2 className="text-xl font-extrabold text-slate-900">
                Cập nhật ảnh thực tế lên Bản đồ Phước Long
              </h2>
            </div>
            <p className="text-sm text-slate-600">
              Thầy cô có thể thay thế ảnh minh họa trên bản đồ bằng ảnh chụp thực tế của{' '}
              <strong>{SCHOOL_NAME}</strong> hoặc khu phố đã xác minh.
            </p>

            <div className="space-y-1.5">
              <label className="block text-sm font-bold text-slate-800">Chọn điểm trên bản đồ</label>
              <select
                value={selectedMapId}
                onChange={(e) => setSelectedMapId(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm bg-white outline-none"
              >
                {mapNodes.map((node) => (
                  <option key={node.id} value={node.id}>
                    {node.title}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="block text-sm font-bold text-slate-800">Ảnh thực tế mới</label>
              <div className="flex flex-col sm:flex-row gap-2">
                <input
                  type="text"
                  value={mapImageInput}
                  onChange={(e) => setMapImageInput(e.target.value)}
                  placeholder="Dán link ảnh hoặc tải ảnh từ máy tính..."
                  className="flex-1 px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm outline-none"
                />
                <label className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-emerald-800 text-xs font-bold cursor-pointer whitespace-nowrap">
                  <Upload className="w-4 h-4" />
                  <span>Chọn ảnh</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleImageUpload(e, 'map')}
                    className="sr-only"
                  />
                </label>
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="block text-sm font-bold text-slate-800">
                Link Video YouTube giới thiệu (tùy chọn)
              </label>
              <input
                type="url"
                value={mapVideoInput}
                onChange={(e) => setMapVideoInput(e.target.value)}
                placeholder="https://www.youtube.com/watch?v=..."
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm outline-none"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 px-5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-sm cursor-pointer"
            >
              Cập nhật điểm bản đồ
            </button>
          </form>

          {/* Manage Existing Resources */}
          <div className="rounded-3xl bg-white border border-slate-200 p-6 space-y-4">
            <h2 className="text-lg font-extrabold text-slate-900">
              Danh sách học liệu ({filteredResources.length})
            </h2>

            <div className="flex flex-col sm:flex-row gap-2">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Lọc theo tên học liệu..."
                  className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 text-sm outline-none"
                />
              </div>
              <select
                value={filterTopic}
                onChange={(e) => setFilterTopic(e.target.value)}
                className="px-3 py-2 rounded-xl border border-slate-200 text-sm bg-white outline-none"
              >
                <option value="all">Tất cả chủ đề</option>
                {MODULES.map((m) => (
                  <option key={m.id} value={m.id}>
                    Chủ đề {m.order}
                  </option>
                ))}
                <option value="general">Tài liệu chung</option>
              </select>
            </div>

            <div className="space-y-2.5 max-h-[380px] overflow-y-auto pr-1">
              {filteredResources.map((res) => (
                <div
                  key={res.id}
                  className="p-3 rounded-2xl border border-slate-200 flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-12 h-12 rounded-xl overflow-hidden bg-sky-50 shrink-0">
                      <SafeImage
                        src={res.imageUrl}
                        alt={res.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-sky-700 truncate">
                        {res.category} · {res.topicLabel}
                      </p>
                      <p className="font-bold text-sm text-slate-900 truncate">{res.title}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => startEdit(res)}
                      aria-label={`Sửa ${res.title}`}
                      className="p-2 rounded-xl bg-sky-50 hover:bg-sky-100 text-sky-700 cursor-pointer"
                    >
                      <Edit3 className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(res.id)}
                      aria-label={`Xóa ${res.title}`}
                      className="p-2 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      </>
      )}
    </div>
  );
};
