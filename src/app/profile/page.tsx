import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ProfileForm from '@/components/ProfileForm';

export default function ProfilePage() {
  return (
    <>
      <Header />
      <div className="profile-page">
        <h1>My Profile</h1>
        <ProfileForm />
      </div>
      <Footer />
    </>
  );
}
