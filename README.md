Card Component:

Image Styling

| Use case                           | Aspect Ratio | Ideal Size (px)  |
| ---------------------------------- | ------------ | ---------------- |
| **General card (MUI / Bootstrap)** | **16:9**     | 320×180, 400×225 |
| Product / media card               | **4:3**      | 400×300          |
| Square cards                       | **1:1**      | 300×300, 400×400 |
| Portrait cards                     | **3:4**      | 300×400          |

\*\*\*Best default: 16:9 (400×225) – works well across desktop & mobile

Width Rules (Responsive)

1. Desktop cards: 280px – 360px width
2. Mobile cards: 100% width (image scales)
3. Use aspect-ratio, not fixed height

Gold Rule:
Never hard-code both width and height
Fix aspect-ratio + use object-fit

object-fit values can be ethier cover, contain or fill

Extra (Performance Tips)

1. Use loading="lazy"
2. Compress images (WebP preferred)
3. Use consistent ratios across grid

Summary:
Ideal card image: 16:9 ratio (400×225)
Key properties: aspect-ratio, object-fit: cover, width: 100%, overflow: hidden
Never hardcode both width & height

\*\*\* aspect ratio for container not for images;

\*\*\* FlexBox:

Conatiner:
display: flex;
flex-direction: row | column;
justify-content: flex-start | center | space-between;
align-items: stretch | center | flex-start;
gap: 12px;
flex-wrap: wrap;

item:
flex-grow
flex-shrink
flex-basis
flex
align-self

\*\*\* Grid:

display: grid;
grid-template-columns: repeat(3, 1fr);
grid-template-rows: auto;
gap: 16px;

grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));

\*\*\*Clamping the lines

display: -webkit-box;
-webkit-line-clamp: 3; // : unset; to rset the clamping;
-webkit-box-orient: vertical;
overflow: hidden;
