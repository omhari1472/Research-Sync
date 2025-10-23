import {
    Briefcase,
    Edit3,
    FileText,
    Linkedin,
    Mail,
    MapPin,
    Save,
    Upload,
    User,
    X
} from 'lucide-react';
import React, { useEffect, useState } from 'react';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { Layout } from '../layout/Layout';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Card, CardContent, CardHeader } from '../ui/card';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { getProfile, updateProfile } from './ProfileApi';

export default function Profile() {
  const [edit, setEdit] = useState(false);
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('about');
  const [form, setForm] = useState({
    bio: '',
    age: 0,
    occupation: '',
    paperPublished: 0,
    expertise: '',
    gmail: '',
    linkedin: '',
    location: '',
    image: '/profile_pic.png',
    about: '',
    project: '',
    imagePreview: '',
  });

  const handleInputs = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setForm((prevForm) => ({ ...prevForm, image: file, imagePreview: reader.result }));
      };
      reader.readAsDataURL(file);
    }
  };

  const changeProfile = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { bio, age, occupation, paperPublished, expertise, gmail, linkedin, location, about, project, image } = form;
  
    const myForm = new FormData();
      myForm.set('bio', bio);
      myForm.set('age', age);
      myForm.set('occupation', occupation);
      myForm.set('paperPublished', paperPublished);
      myForm.set('expertise', expertise);
      myForm.set('gmail', gmail);
      myForm.set('linkedin', linkedin);
      myForm.set('location', location);
      myForm.set('about', about);
      myForm.set('project', project);
      myForm.set('image', image);

      const response = await updateProfile(myForm);
      const result = await response.data.profile;
      setData(result);
      setEdit(false);
      toast.success('Profile updated successfully!');
    } catch (error) {
    console.error('Error updating profile:', error);
      toast.error('Failed to update profile');
    } finally {
    setLoading(false);
  }
};

  useEffect(() => {
    async function fetchProfile() {
      try {
  const response = await getProfile();
        const userData = response.data.user[0];
        if (userData) {
          setData(userData);
          setForm({
            bio: userData.bio || '',
            age: userData.age || 0,
            occupation: userData.occupation || '',
            paperPublished: userData.paperPublished || 0,
            expertise: userData.expertise || '',
            gmail: userData.gmail || '',
            linkedin: userData.linkedin || '',
            location: userData.location || '',
            about: userData.about || '',
            project: userData.project || '',
            image: userData.image?.url || '/profile_pic.png',
            imagePreview: userData.image?.url || '',
          });
        }
      } catch (error) {
        console.error('Error fetching profile:', error);
      }
    }
    fetchProfile();
  }, []);

  return (
    <Layout>
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Sidebar - Profile Info */}
          <div className="lg:col-span-1">
            <Card>
              <CardContent className="p-6">
                <div className="text-center mb-6">
                  <div className="relative inline-block">
                    <Avatar className="h-32 w-32 mx-auto mb-4">
                      <AvatarImage src={form.imagePreview || data?.image?.url || '/profile_pic.png'} />
                      <AvatarFallback>
                        <User className="h-16 w-16" />
                      </AvatarFallback>
                    </Avatar>
                    {edit && (
                      <label
                        htmlFor="avatar-upload"
                        className="absolute bottom-4 right-0 bg-primary text-white p-2 rounded-full cursor-pointer hover:bg-primary-700"
                      >
                        <Upload className="h-4 w-4" />
                        <input
                          id="avatar-upload"
                          type="file"
                          accept="image/*"
                          onChange={handleFileChange}
                          className="hidden"
                        />
                      </label>
                    )}
                  </div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-2">
                    {sessionStorage.getItem('email')?.split('@')[0] || 'User'}
                  </h2>
                  {edit ? (
                    <Input
                      name="bio"
                      value={form.bio}
                      onChange={handleInputs}
                      placeholder="Your bio"
                      className="text-center"
                    />
                  ) : (
                    <p className="text-slate-600">{data?.bio || 'Add your bio'}</p>
                  )}
                      </div>

                {/* Stats */}
                <div className="space-y-4 mb-6">
                  <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                    <div className="flex items-center space-x-2">
                      <Briefcase className="h-4 w-4 text-slate-600" />
                      <span className="text-sm text-slate-600">Age</span>
                    </div>
                    {edit ? (
                      <Input
                        type="number"
                        name="age"
                        value={form.age}
                        onChange={handleInputs}
                        className="w-20 h-8"
                      />
                    ) : (
                      <span className="font-semibold">{data?.age || 'N/A'}</span>
                    )}
                      </div>
                      
                  <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                    <div className="flex items-center space-x-2">
                      <Briefcase className="h-4 w-4 text-slate-600" />
                      <span className="text-sm text-slate-600">Occupation</span>
                    </div>
                    {edit ? (
                      <Input
                        name="occupation"
                        value={form.occupation}
                        onChange={handleInputs}
                        className="w-32 h-8"
                      />
                    ) : (
                      <span className="font-semibold">{data?.occupation || 'N/A'}</span>
                    )}
                      </div>

                  <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                    <div className="flex items-center space-x-2">
                      <FileText className="h-4 w-4 text-slate-600" />
                      <span className="text-sm text-slate-600">Papers</span>
                    </div>
                    {edit ? (
                      <Input
                        type="number"
                        name="paperPublished"
                        value={form.paperPublished}
                        onChange={handleInputs}
                        className="w-20 h-8"
                      />
                    ) : (
                      <span className="font-semibold">{data?.paperPublished || 0}</span>
                    )}
            </div>

                  <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                    <div className="flex items-center space-x-2">
                      <MapPin className="h-4 w-4 text-slate-600" />
                      <span className="text-sm text-slate-600">Location</span>
                    </div>
                    {edit ? (
                      <Input
                        name="location"
                        value={form.location}
                        onChange={handleInputs}
                        className="w-32 h-8"
                      />
                    ) : (
                      <span className="font-semibold">{data?.location || 'N/A'}</span>
                    )}
                  </div>
                </div>

                {/* Expertise */}
                <div className="mb-6">
                  <Label className="text-sm text-slate-600 mb-2 block">Expertise</Label>
                  {edit ? (
                    <Input
                      name="expertise"
                      value={form.expertise}
                      onChange={handleInputs}
                      placeholder="Your expertise"
                    />
                  ) : data?.expertise ? (
                    <div className="flex flex-wrap gap-2">
                      {data.expertise.split(',').map((skill, i) => (
                        <Badge key={i} variant="secondary">
                          {skill.trim()}
                        </Badge>
                      ))}
                    </div>
                  ) : (
                    <p className="text-sm text-slate-500">Add your expertise</p>
                  )}
                </div>

                {/* Edit Button */}
                {edit ? (
                  <div className="flex space-x-2">
                    <Button onClick={changeProfile} disabled={loading} className="flex-1">
                      <Save className="h-4 w-4 mr-2" />
                      {loading ? 'Saving...' : 'Save'}
                    </Button>
                    <Button variant="outline" onClick={() => setEdit(false)} className="flex-1">
                      <X className="h-4 w-4 mr-2" />
                      Cancel
                    </Button>
              </div>
                ) : (
                  <Button onClick={() => setEdit(true)} className="w-full">
                    <Edit3 className="h-4 w-4 mr-2" />
                    Edit Profile
                  </Button>
                )}
              </CardContent>
            </Card>
      </div>

          {/* Right Content - Tabs */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <div className="flex space-x-2 border-b border-slate-200 -mx-6 px-6 pb-3">
                  <button
                    onClick={() => setActiveTab('about')}
                    className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
                      activeTab === 'about'
                        ? 'bg-primary text-white'
                        : 'text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    About
                  </button>
                  <button
                    onClick={() => setActiveTab('projects')}
                    className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
                      activeTab === 'projects'
                        ? 'bg-primary text-white'
                        : 'text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    Projects
                  </button>
                  <button
                    onClick={() => setActiveTab('contact')}
                    className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
                      activeTab === 'contact'
                        ? 'bg-primary text-white'
                        : 'text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    Contact
                  </button>
                      </div>
              </CardHeader>
              <CardContent className="p-6">
                {activeTab === 'about' && (
                  <div>
                    <h3 className="text-xl font-semibold text-slate-900 mb-4">About Me</h3>
                    {edit ? (
                      <textarea
                        name="about"
                        value={form.about}
                        onChange={handleInputs}
                        placeholder="Tell us about yourself..."
                        className="w-full min-h-[200px] rounded-lg border border-slate-300 p-3"
                      />
                    ) : (
                      <p className="text-slate-700 leading-relaxed">
                        {data?.about ||
                          'Add information about yourself, your research interests, and your academic background.'}
                      </p>
                    )}
                  </div>
                )}

                {activeTab === 'projects' && (
                  <div>
                    <h3 className="text-xl font-semibold text-slate-900 mb-4">Current Projects</h3>
                    {edit ? (
                      <textarea
                        name="project"
                        value={form.project}
                        onChange={handleInputs}
                        placeholder="Describe your current projects..."
                        className="w-full min-h-[200px] rounded-lg border border-slate-300 p-3"
                      />
                    ) : (
                      <p className="text-slate-700 leading-relaxed">
                        {data?.project || 'Add information about your current research projects.'}
                      </p>
                    )}
                      </div>
                )}

                {activeTab === 'contact' && (
                  <div className="space-y-4">
                    <h3 className="text-xl font-semibold text-slate-900 mb-4">Connect With Me</h3>
                    
                    <div className="flex items-center space-x-3 p-4 bg-slate-50 rounded-lg">
                      <Mail className="h-5 w-5 text-primary" />
                      {edit ? (
                        <Input
                          type="email"
                          name="gmail"
                          value={form.gmail}
                          onChange={handleInputs}
                          placeholder="your.email@example.com"
                        />
                      ) : (
                        <a href={`mailto:${data?.gmail}`} className="text-primary hover:underline">
                          {data?.gmail || 'Add your email'}
                        </a>
                      )}
                    </div>

                    <div className="flex items-center space-x-3 p-4 bg-slate-50 rounded-lg">
                      <Linkedin className="h-5 w-5 text-primary" />
                      {edit ? (
                        <Input
                          name="linkedin"
                          value={form.linkedin}
                          onChange={handleInputs}
                          placeholder="linkedin.com/in/yourprofile"
                        />
                      ) : (
                        <a
                          href={data?.linkedin}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-primary hover:underline"
                        >
                          {data?.linkedin || 'Add your LinkedIn'}
                        </a>
                      )}
                    </div>
                            </div>
                )}
              </CardContent>
            </Card>
                </div>
              </div>
            </div>

      <ToastContainer position="top-center" autoClose={3000} theme="light" />
    </Layout>
  );
}
