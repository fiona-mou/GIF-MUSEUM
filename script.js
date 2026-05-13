// 你的素材库：可以混用本地链接和网络链接
const assets = [
  
  "./assets/0288.gif",
  "./assets/pink-a.gif" ,
  "./assets/uuseltre.gif" ,
  "./assets/star1.gif" ,
  "./assets/empbanner04.gif" ,
  "./assets/star2.gif",
  "./assets/sun.gif",
  "./assets/dark.gif",
  "./assets/heart.gif"
];

function spawnImage(e) {
  // 1. 创建一个新的原生图片标签 <img>
  const img = document.createElement('img');
  
  // 2. 随机抽取一张图片的链接赋值给它
  img.src = assets[Math.floor(Math.random() * assets.length)];
  
  // 3. 赋予 CSS 类名，使其获得绝对定位
  img.className = 'collage-item';
  
  // 4. 将位置设置为当前鼠标的 X 和 Y 坐标
  // 加上一些随机偏移，产生疯狂的抖动扩散感
  img.style.left = (e.clientX + (Math.random() * 40 - 20)) + 'px';
  img.style.top = (e.clientY + (Math.random() * 40 - 20)) + 'px';
  
  // 5. 随机缩放大小，增加错落感
  const randomSize = Math.random() * 150 + 50; // 50px 到 200px 之间
  img.style.width = randomSize + 'px';
  
  // 6. 把这张图片正式插入到网页中
  document.body.appendChild(img);

  // 7. 性能保护（可选）：为了防止浏览器卡死，超过 200 张图片后开始删除最早的图
  const allImages = document.querySelectorAll('.collage-item');
  if (allImages.length > 200) {
    allImages[0].remove();
  }
}

// 核心互动：当鼠标在屏幕上移动时，像画笔一样喷射图片
document.addEventListener('mousemove', spawnImage);

// 如果你想在移动端也能用手指出这种效果：
document.addEventListener('touchmove', (e) => {
  spawnImage(e.touches[0]);
});