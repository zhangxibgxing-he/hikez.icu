const fs = require('fs');
const path = require('path');

// 获取所有HTML文件
function getAllHtmlFiles(directory) {
  let htmlFiles = [];
  const files = fs.readdirSync(directory);
  
  files.forEach(file => {
    const fullPath = path.join(directory, file);
    const stats = fs.statSync(fullPath);
    
    if (stats.isDirectory()) {
      // 跳过assets目录，避免修改CSS或JS文件
      if (file !== 'assets') {
        htmlFiles = htmlFiles.concat(getAllHtmlFiles(fullPath));
      }
    } else if (path.extname(file) === '.html') {
      htmlFiles.push(fullPath);
    }
  });
  
  return htmlFiles;
}

// 更新图片引用
function updateImageReferences(htmlFiles) {
  htmlFiles.forEach(file => {
    console.log(`Processing ${file}...`);
    let content = fs.readFileSync(file, 'utf8');
    
    // 将所有.jpg图片引用替换为.svg
    const updatedContent = content.replace(/src="([^"]+)\.jpg"/g, 'src="$1.svg"');
    
    // 如果内容有变化，写回文件
    if (updatedContent !== content) {
      fs.writeFileSync(file, updatedContent, 'utf8');
      console.log(`Updated ${file}`);
    }
  });
}

// 执行更新
const htmlFiles = getAllHtmlFiles('./');
console.log(`Found ${htmlFiles.length} HTML files`);
updateImageReferences(htmlFiles);
console.log('Image reference update completed!');