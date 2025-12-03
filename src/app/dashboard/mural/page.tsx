"use client";

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ArrowLeft, Plus, Heart, Camera, Smile, TrendingUp, Image as ImageIcon } from 'lucide-react';
import { getUser, getMuralPosts, saveMuralPost, addXP, updateMission } from '@/lib/storage';
import type { MuralPost } from '@/lib/types';

export default function MuralPage() {
  const router = useRouter();
  const [posts, setPosts] = useState<MuralPost[]>([]);
  const [isCreating, setIsCreating] = useState(false);
  const [newPost, setNewPost] = useState({
    type: 'feeling' as 'feeling' | 'progress' | 'photo',
    content: '',
    photo: '',
  });

  useEffect(() => {
    const user = getUser();
    if (!user) {
      router.push('/');
      return;
    }

    const userPosts = getMuralPosts(user.id);
    setPosts(userPosts);
  }, [router]);

  const handleCreatePost = () => {
    const user = getUser();
    if (!user || !newPost.content) return;

    const post: MuralPost = {
      id: Date.now().toString(),
      userId: user.id,
      type: newPost.type,
      content: newPost.content,
      photo: newPost.photo || undefined,
      createdAt: new Date().toISOString(),
      likes: 0,
    };

    saveMuralPost(post);
    setPosts([post, ...posts]);
    setIsCreating(false);
    setNewPost({ type: 'feeling', content: '', photo: '' });
    
    // Adicionar XP e atualizar missão
    addXP(15);
    updateMission('3', posts.length + 1);
  };

  const handlePhotoUpload = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/*';
    input.onchange = (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = () => {
          setNewPost({ ...newPost, photo: reader.result as string });
        };
        reader.readAsDataURL(file);
      }
    };
    input.click();
  };

  const getPostIcon = (type: string) => {
    switch (type) {
      case 'feeling':
        return <Smile className="w-5 h-5 text-pink-500" />;
      case 'progress':
        return <TrendingUp className="w-5 h-5 text-emerald-500" />;
      case 'photo':
        return <ImageIcon className="w-5 h-5 text-blue-500" />;
      default:
        return null;
    }
  };

  const getPostTypeLabel = (type: string) => {
    switch (type) {
      case 'feeling':
        return 'Sentimento';
      case 'progress':
        return 'Evolução';
      case 'photo':
        return 'Foto';
      default:
        return '';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Header */}
      <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="icon" onClick={() => router.push('/dashboard')}>
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <div>
              <h1 className="text-xl font-bold">Meu Mural</h1>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Compartilhe sua jornada
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Stats Card */}
        <Card className="mb-6 border-2 shadow-xl bg-gradient-to-br from-pink-500 to-rose-600 text-white">
          <CardHeader>
            <CardTitle>Seu Mural</CardTitle>
            <CardDescription className="text-pink-100">
              {posts.length} posts compartilhados
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex gap-4">
              <div className="text-center">
                <p className="text-2xl font-bold">{posts.filter(p => p.type === 'feeling').length}</p>
                <p className="text-xs text-pink-100">Sentimentos</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold">{posts.filter(p => p.type === 'progress').length}</p>
                <p className="text-xs text-pink-100">Evoluções</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold">{posts.filter(p => p.type === 'photo').length}</p>
                <p className="text-xs text-pink-100">Fotos</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Create Post Button */}
        <Dialog open={isCreating} onOpenChange={setIsCreating}>
          <DialogTrigger asChild>
            <Button className="w-full mb-6 bg-gradient-to-r from-pink-500 to-rose-600 hover:from-pink-600 hover:to-rose-700">
              <Plus className="w-4 h-4 mr-2" />
              Novo Post
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-lg">
            <DialogHeader>
              <DialogTitle>Criar Post</DialogTitle>
              <DialogDescription>
                Compartilhe seus sentimentos, evolução ou fotos
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <Tabs value={newPost.type} onValueChange={(v) => setNewPost({ ...newPost, type: v as any })}>
                <TabsList className="grid w-full grid-cols-3">
                  <TabsTrigger value="feeling">
                    <Smile className="w-4 h-4 mr-1" />
                    Sentimento
                  </TabsTrigger>
                  <TabsTrigger value="progress">
                    <TrendingUp className="w-4 h-4 mr-1" />
                    Evolução
                  </TabsTrigger>
                  <TabsTrigger value="photo">
                    <ImageIcon className="w-4 h-4 mr-1" />
                    Foto
                  </TabsTrigger>
                </TabsList>
              </Tabs>

              <Textarea
                placeholder={
                  newPost.type === 'feeling'
                    ? 'Como você está se sentindo hoje?'
                    : newPost.type === 'progress'
                    ? 'Compartilhe sua evolução...'
                    : 'Descreva sua foto...'
                }
                value={newPost.content}
                onChange={(e) => setNewPost({ ...newPost, content: e.target.value })}
                rows={4}
              />

              <Button
                variant="outline"
                className="w-full"
                onClick={handlePhotoUpload}
              >
                <Camera className="w-4 h-4 mr-2" />
                {newPost.photo ? 'Trocar Foto' : 'Adicionar Foto'}
              </Button>

              {newPost.photo && (
                <img
                  src={newPost.photo}
                  alt="Preview"
                  className="w-full h-48 object-cover rounded-lg"
                />
              )}

              <Button onClick={handleCreatePost} className="w-full" disabled={!newPost.content}>
                Publicar
              </Button>
            </div>
          </DialogContent>
        </Dialog>

        {/* Posts Feed */}
        <div className="space-y-4">
          {posts.length === 0 ? (
            <Card className="border-2">
              <CardContent className="p-12 text-center">
                <Heart className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600 dark:text-gray-400 mb-2">
                  Seu mural está vazio
                </p>
                <p className="text-sm text-gray-500">
                  Comece compartilhando seus sentimentos e evolução!
                </p>
              </CardContent>
            </Card>
          ) : (
            posts.map((post) => (
              <Card key={post.id} className="border-2 hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      {getPostIcon(post.type)}
                      <span className="text-sm font-medium text-gray-600 dark:text-gray-400">
                        {getPostTypeLabel(post.type)}
                      </span>
                    </div>
                    <span className="text-xs text-gray-500">
                      {new Date(post.createdAt).toLocaleDateString('pt-BR', {
                        day: 'numeric',
                        month: 'short',
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </span>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-800 dark:text-gray-200 mb-4 whitespace-pre-wrap">
                    {post.content}
                  </p>
                  {post.photo && (
                    <img
                      src={post.photo}
                      alt="Post"
                      className="w-full h-64 object-cover rounded-lg mb-4"
                    />
                  )}
                  <div className="flex items-center gap-4 pt-4 border-t">
                    <Button variant="ghost" size="sm">
                      <Heart className="w-4 h-4 mr-1" />
                      {post.likes}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
