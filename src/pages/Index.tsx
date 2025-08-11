
import { Helmet } from "react-helmet-async";
import { Hero } from "@/components/sections/Hero";
import { Button } from "@/components/ui/button";
import { SafeLink } from "@/components/router/SafeLink";

const Index = () => {
  return (
    <>
      <Helmet>
        <title>MAW Sports | متجر كلاسيك وسبورت</title>
        <meta name="description" content="متجر ملابس كلاسيكية وسبورت وأدوات رياضية بطابع فرعوني ذهبي." />
        <link rel="canonical" href="/" />
      </Helmet>
      <div className="container py-10 space-y-12">
        <Hero />

        <section className="grid gap-6 md:grid-cols-2">
          <article className="rounded-xl border border-border p-8 bg-card">
            <h2 className="font-arabic text-2xl font-bold">الملابس الكلاسيك</h2>
            <p className="text-muted-foreground mt-2">تفاصيل أنيقة وخامات فاخرة.</p>
            <SafeLink to="/classic"><Button className="mt-4" variant="gold">اكتشف الآن</Button></SafeLink>
          </article>
          <article className="rounded-xl border border-border p-8 bg-card">
            <h2 className="font-arabic text-2xl font-bold">ملابس سبورت والأدوات</h2>
            <p className="text-muted-foreground mt-2">راحة وأداء بتصميم حديث.</p>
            <SafeLink to="/sport"><Button className="mt-4" variant="gold">ابدأ التسوق</Button></SafeLink>
          </article>
        </section>
      </div>
    </>
  );
};

export default Index;
