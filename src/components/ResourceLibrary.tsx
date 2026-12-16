import React, { useState } from 'react';
import {
  BookOpen,
  ExternalLink,
  FileText,
  Gamepad2,
  Image as ImageIcon,
  Printer,
  Search,
  Upload,
  Video,
  X,
} from 'lucide-react';
import { ASSETS, SCHOOL_NAME } from '../data/curriculum';
import { extractYouTubeEmbedUrl } from '../services/storage';
import { LearningResource, PageId, ResourceCategory } from '../types/education';
import { AudioButton } from './AudioControls';
import { SafeImage } from './Illustrations';

const CATEGORIES: ('Tất cả' | ResourceCategory)[] = [
  'Tất cả',
  'Hình ảnh địa phương',
  'Video khám phá',
  'Truyện tranh AI',
  'Trò chơi tương tác',
  'Phiếu học tập',
  'Tài liệu dành cho giáo viên',
];

interface ResourceLibraryProps {
  resources: LearningResource[];
  selectedResource: LearningResource | null;
  onSelectResource: (res: LearningResource | null) => void;
  onOpenStory: (storyId: string) => void;
  onNavigate: (page: PageId) => void;
}

export const ResourceLibrary: React.FC<ResourceLibraryProps> = ({
  resources,
  selectedResource,
  onSelectResource,
  onOpenStory,
  onNavigate,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<'Tất cả' | ResourceCategory>('Tất cả');

  const filtered = resources.filter((res) => {
    const matchCategory = activeCategory === 'Tất cả' || res.category === activeCategory;
    const q = searchQuery.trim().toLowerCase();
    const matchQuery =
      !q ||
      res.title.toLowerCase().includes(q) ||
      res.description.toLowerCase().includes(q) ||
      res.topicLabel.toLowerCase().includes(q);
    return matchCategory && matchQuery;
  });

  const getCategoryIcon = (cat: ResourceCategory) => {
    switch (cat) {
      case 'Hình ảnh địa phương':
        return <ImageIcon className="w-4 h-4 text-sky-600" />;
      case 'Video khám phá':
        return <Video className="w-4 h-4 text-rose-600" />;
      case 'Truyện tranh AI':
        return <BookOpen className="w-4 h-4 text-emerald-600" />;
      case 'Trò chơi tương tác':
        return <Gamepad2 className="w-4 h-4 text-orange-600" />;
      case 'Phiếu học tập':
        return <FileText className="w-4 h-4 text-amber-600" />;
      default:
        return <BookOpen className="w-4 h-4 text-teal-600" />;
    }
  };

  return (
    <div className="space-y-6">
      <div className="rounded-3xl bg-white border border-sky-200 p-6 space-y-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold text-sky-700">
              {SCHOOL_NAME} · Kho học liệu số lớp 1
            </p>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
              Thư viện học liệu số
            </h1>
          </div>

          <div className="relative w-full md:w-80">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Tìm bài học, truyện tranh, phiếu..."
              aria-label="Tìm kiếm học liệu"
              className="w-full pl-10 pr-4 py-2.5 rounded-2xl border border-slate-200 bg-slate-50 focus:bg-white focus:border-sky-400 outline-none text-sm"
            />
          </div>
        </div>

        {/* Interactive Category Tabs */}
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeCategory === cat
                  ? 'bg-sky-600 text-white border-sky-600'
                  : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-sky-50'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Resource Cards */}
      {filtered.length === 0 ? (
        <div className="rounded-3xl bg-white border border-slate-200 p-10 text-center space-y-3">
          <p className="font-bold text-slate-800">Không tìm thấy học liệu phù hợp.</p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setActiveCategory('Tất cả');
            }}
            className="px-4 py-2 rounded-xl bg-sky-600 text-white text-sm font-bold cursor-pointer"
          >
            Xem lại tất cả học liệu
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((res) => (
            <article
              key={res.id}
              className="rounded-3xl bg-white border border-slate-200 p-4 flex flex-col justify-between gap-4 hover:border-sky-300 transition-colors"
            >
              <div className="space-y-3">
                <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-sky-50 border border-slate-100">
                  <SafeImage
                    src={res.imageUrl}
                    alt={res.title}
                    className="w-full h-full object-cover"
                    fallbackTitle={res.title}
                  />
                </div>
                <div className="space-y-1.5">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-600">
                    {getCategoryIcon(res.category)}
                    <span>{res.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="truncate">{res.topicLabel}</span>
                  </div>
                  <h2 className="font-bold text-base text-slate-900 leading-snug">{res.title}</h2>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed line-clamp-2">
                    {res.description}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    if (res.storyId) {
                      onOpenStory(res.storyId);
                    } else if (res.category === 'Trò chơi tương tác') {
                      onNavigate('games');
                    } else {
                      onSelectResource(res);
                    }
                  }}
                  className="flex-1 py-2.5 px-4 rounded-xl bg-sky-50 hover:bg-sky-600 text-sky-800 hover:text-white border border-sky-200 font-bold text-sm transition-colors cursor-pointer whitespace-nowrap"
                >
                  {res.storyId
                    ? 'Đọc & Nghe truyện'
                    : res.category === 'Trò chơi tương tác'
                    ? 'Mở Góc trò chơi'
                    : 'Xem học liệu'}
                </button>
                <AudioButton
                  text={`${res.title}. ${res.description}`}
                  trackId={`lib-res-${res.id}`}
                  label={`Nghe mô tả ${res.title}`}
                  variant="icon"
                />
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Resource Detail Viewer Modal */}
      {selectedResource && (
        <ResourceModal
          resource={selectedResource}
          onClose={() => onSelectResource(null)}
          onGoTeacher={() => {
            onSelectResource(null);
            onNavigate('teacher');
          }}
        />
      )}
    </div>
  );
};

export const ResourceModal: React.FC<{
  resource: LearningResource;
  onClose: () => void;
  onGoTeacher: () => void;
}> = ({ resource, onClose, onGoTeacher }) => {
  const youtubeEmbed = extractYouTubeEmbedUrl(resource.mediaUrl);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4"
      role="dialog"
      aria-modal="true"
    >
      <div className="w-full max-w-3xl rounded-3xl bg-white border border-sky-200 shadow-xl overflow-hidden max-h-[90vh] flex flex-col">
        <div className="flex items-center justify-between px-6 py-4 bg-sky-50 border-b border-sky-100">
          <div className="min-w-0 pr-4">
            <p className="text-xs font-semibold text-sky-700">
              {resource.category} · {resource.topicLabel}
            </p>
            <h3 className="font-extrabold text-lg text-slate-900 truncate">{resource.title}</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng cửa sổ"
            className="w-10 h-10 rounded-xl flex items-center justify-center text-slate-600 hover:bg-white cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto space-y-5">
          <p className="text-sm sm:text-base text-slate-700">{resource.description}</p>

          {/* YouTube video embed if available */}
          {youtubeEmbed && (
            <div className="aspect-video rounded-2xl overflow-hidden border border-slate-200 bg-slate-900">
              <iframe
                src={youtubeEmbed}
                title={resource.title}
                className="w-full h-full"
                allowFullScreen
              />
            </div>
          )}

          {/* Built-in AI Comic Panels */}
          {resource.comicPanels && resource.comicPanels.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {resource.comicPanels.map((panel, idx) => {
                const bg = {
                  sky: 'bg-sky-50 border-sky-200',
                  green: 'bg-emerald-50 border-emerald-200',
                  yellow: 'bg-amber-50 border-amber-200',
                  orange: 'bg-orange-50 border-orange-200',
                  pink: 'bg-pink-50 border-pink-200',
                }[panel.sceneTheme];

                const avatar =
                  panel.speaker === 'Nam'
                    ? ASSETS.mascotNam
                    : panel.speaker === 'Linh'
                    ? ASSETS.mascotLinh
                    : ASSETS.schoolCampus;

                return (
                  <div key={panel.id} className={`rounded-2xl border p-4 space-y-3 ${bg}`}>
                    <div className="flex items-center justify-between text-xs font-bold text-slate-600">
                      <span>Khung {idx + 1}</span>
                      <span>{panel.caption}</span>
                    </div>
                    <div className="flex items-start gap-3">
                      <SafeImage
                        src={avatar}
                        alt={panel.speaker}
                        className="w-14 h-14 rounded-full object-cover border-2 border-white shrink-0"
                      />
                      <div className="bg-white rounded-2xl p-3 border border-white/80 shadow-xs flex-1">
                        <p className="text-xs font-extrabold text-sky-700 mb-1">{panel.speaker}</p>
                        <p className="text-sm text-slate-800 leading-relaxed">
                          &ldquo;{panel.dialogue}&rdquo;
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Image preview when not comic */}
          {!resource.comicPanels && !youtubeEmbed && resource.imageUrl && (
            <div className="rounded-2xl overflow-hidden border border-slate-200 max-h-80 bg-slate-50">
              <SafeImage
                src={resource.imageUrl}
                alt={resource.title}
                className="w-full h-full max-h-80 object-cover"
              />
            </div>
          )}

          {/* Text / Worksheet Content */}
          {resource.content && (
            <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4 whitespace-pre-line text-sm text-slate-800 leading-relaxed">
              {resource.content}
            </div>
          )}

          {/* Placeholder Notice if teacher hasn't uploaded actual file */}
          {resource.isPlaceholder && !resource.mediaUrl && (
            <div className="rounded-2xl bg-amber-50 border border-amber-200 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-start gap-3">
                <Upload className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-sm text-amber-950">
                    Chưa có tệp thực tế được giáo viên tải lên
                  </p>
                  <p className="text-xs text-amber-800 mt-0.5">
                    Thầy cô có thể thêm ảnh chụp địa phương, link YouTube hoặc tệp PDF vào mục này
                    tại Góc giáo viên.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onGoTeacher}
                className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs sm:text-sm whitespace-nowrap shrink-0 cursor-pointer"
              >
                Mở Góc giáo viên
              </button>
            </div>
          )}

          {/* Action buttons for external PDF/Document or Print */}
          <div className="flex flex-wrap items-center justify-end gap-3 pt-2 border-t border-slate-100">
            {resource.mediaUrl && !youtubeEmbed && (
              <a
                href={resource.mediaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-sm font-bold"
              >
                <ExternalLink className="w-4 h-4" />
                <span>Mở tài liệu liên kết</span>
              </a>
            )}
            {resource.category === 'Phiếu học tập' && (
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold cursor-pointer"
              >
                <Printer className="w-4 h-4" />
                <span>In phiếu học tập</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
