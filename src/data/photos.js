// Every photo on the site, by short name.
// Until you run `npm run pull-photos`, these load from your Squarespace account.
// Run it BEFORE cancelling Squarespace, or the photos will disappear.
//
// To add a new photo: put the file in public/images/work/ and use its path
// (e.g. 'images/work/my-photo.jpg') anywhere a photo name is used.
import { local } from './photo-source.js'

const CDN = 'https://images.squarespace-cdn.com/content/v1/688bbb569adcd758dc63cbc7/'
const CDN2 = 'https://images.squarespace-cdn.com/content/688bbb569adcd758dc63cbc7/'
const WED = 'https://static1.squarespace.com/static/688bbb569adcd758dc63cbc7/68f2a0d4c2b6034daa826d1d/'

export const remote = {
  'derby-crew': CDN + 'fae55421-a410-4730-86d3-7b0e96180f2e/20260718_DG_Soapbox_Derby-53.jpg',
  'derby-05': CDN + 'af6d6bec-7e46-4b75-be73-1de93399fa3a/20260718_DG_Soapbox_Derby-5.jpg',
  'derby-07': CDN + '4a4f9377-cde8-490c-9ee2-970b25e8ab53/20260718_DG_Soapbox_Derby-7.jpg',
  'derby-08': CDN + '52575ef7-e10c-4351-b67c-c8c40e34224a/20260718_DG_Soapbox_Derby-8.jpg',
  'derby-10': CDN + '3b4285d3-ca47-4708-925d-f829e0e5f177/20260718_DG_Soapbox_Derby-10.jpg',
  'derby-11': CDN + '8c450877-cba5-4624-8356-583df4bf031b/20260718_DG_Soapbox_Derby-11.jpg',
  'derby-24': CDN + 'b38ce86e-9a35-4de4-bcb6-5e5cb362679e/20260718_DG_Soapbox_Derby-24.jpg',
  'derby-28': CDN + '60147b70-1951-4aa6-baae-0512da114c56/20260718_DG_Soapbox_Derby-28.jpg',
  'derby-49': CDN + '7091a57c-3425-4e90-9e81-147498024778/20260718_DG_Soapbox_Derby-49.jpg',
  'derby-50': CDN + '97059eed-078d-42f1-adb0-064965f56032/20260718_DG_Soapbox_Derby-50.jpg',
  'derby-71': CDN + 'c4ef7698-b7a6-444f-8f60-6b5505e4d070/20260718_DG_Soapbox_Derby-71.jpg',

  'freezefest-014': CDN + 'a5ce19fa-9689-4f99-9f42-567656656dd2/20251207_Freezefest-014.jpg',
  'freezefest-023': CDN + '6ae88554-58d1-4812-b739-b8a00701afbc/20251207_Freezefest-023.jpg',
  'freezefest-026': CDN + 'd5b28416-a27b-4f5d-8e73-a7ab9e222cab/20251207_Freezefest-026.jpg',
  'freezefest-060': CDN + '666012ba-988f-41c8-a4f1-ee75e6683a39/20251207_Freezefest-060.jpg',
  'freezefest-065': CDN + '2df4c732-f1b4-4e77-8ea2-264413df27b6/20251207_Freezefest-065.jpg',
  'freezefest-091': CDN + 'b60bfbaa-75a8-4433-a9c3-497bca2e6b9f/20251207_Freezefest-091.jpg',

  'eq-006': CDN + '98955e31-622e-4259-b860-bc89ff92b68b/20250720_EQ-6.jpg',
  'eq-015': CDN + '6d574c3e-aba1-4d81-8e8c-e6f0704db7ea/20250720_EQ-15.jpg',
  'eq-023': CDN + 'ea13836e-4776-4abb-942c-5b4433ef0f89/20250720_EQ-23.jpg',
  'eq-042': CDN + '5cc98ca8-1cdd-44ab-9836-d432550cf08a/20250720_EQ-42.jpg',
  'eq-052': CDN + '81d2b178-0162-4e08-bbe9-cc7816a1e054/20250720_EQ-52.jpg',
  'eq-058': CDN + '551e8e79-23d0-429b-895f-cb0148b15352/20250720_EQ-58.jpg',
  'eq-099': CDN + 'fd54769d-455f-41bc-afd2-655d53704c6c/20250720_EQ-99.jpg',
  'eq-117': CDN + '4c7d962f-4034-4054-bbbc-c3905949150d/20250720_EQ-117.jpg',

  'newberlin-hat': CDN2 + '86af99b4-2709-41e8-ae20-e6c0fa7b82e6/DSC01117.jpg',
  'newberlin-1': CDN + 'e73daafa-7c20-41fb-8322-49dd4d27afcc/Still+2025-08-26+201507_1.1.1.jpg',
  'newberlin-2': CDN + 'b422ec84-37bf-4a03-a2ae-6e481e4d47bf/Still+2025-08-26+201507_1.2.1.jpg',
  'newberlin-3': CDN + '1a2736c6-6415-4a75-a028-b3f696adc230/Still+2025-08-26+201507_1.3.1.jpg',
  'newberlin-4': CDN + '1fff9b87-167d-40e2-8028-375cc955c8b1/Still+2025-08-26+201507_1.4.1.jpg',
  'newberlin-5': CDN + '21f49a77-11df-4877-a400-f8cffaa4b338/Still+2025-08-26+201507_1.5.1.jpg',

  'durasilk-2faced': CDN2 + 'edd59b14-2dc8-4705-9206-011a19019dbf/Still+2025-03-25+102910_1.7.1.jpg',

  'brittney-keith': WED + '68f2a12337dfbf04349fa011/1760735006745/IMG_0405.jpg',
  'madison-jamie': CDN2 + '105dec76-a662-4290-9185-ae75110b96a7/IMG_0407.jpg',

  'team-gracie': CDN + '8412bbe2-abfb-4363-9f85-1f4a3ace03d1/Ford%2C+Gracie+Headshot+%281%29.jpg',
  'team-emma': CDN + '6a146656-6ffe-4901-b26b-14ae5288eca9/TJL_6494.jpg',
  'team-tj': CDN + 'a2c00d7a-7640-4a4d-b009-52671efbefcc/20260209_BC_Light+test_028.JPEG',
  'team-derek': CDN + 'd1447d3d-0668-49fe-bba1-3107240559e5/Galperin%2C+Derek-1.jpg',
  'team-sarah': CDN + '1e0d62fa-1524-46b9-a0a9-a8b46a418f5c/32C0043B-314B-422C-8BEF-4C2FFAABFF94.jpg',
}

// photo('eq-042', 1000) → a URL. Paths like 'images/work/x.jpg' pass straight through.
export const photo = (key, w = 1500) => {
  if (!key || !remote[key]) {
    // images/projects/ files come in two sizes: name.jpg and name-800.jpg
    return key?.startsWith('images/projects/') && w <= 800 ? key.replace('.jpg', '-800.jpg') : key || ''
  }
  return local ? `images/photos/${key}.jpg` : `${remote[key]}?format=${w}w`
}
export const srcSet = (key) =>
  key?.startsWith('images/projects/') ? `${key.replace('.jpg', '-800.jpg')} 800w, ${key} 1900w` :
  !local && remote[key] ? [500, 750, 1000, 1500, 2500].map((w) => `${photo(key, w)} ${w}w`).join(', ') : undefined
