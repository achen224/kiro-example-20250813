---
title: "JavaScript Async/Await 深度解析"
description: "從 Promise 到 Async/Await，完整理解 JavaScript 異步程式設計的演進，學習如何優雅地處理異步操作和錯誤處理。"
date: "2024-01-22"
tags: ["JavaScript", "異步程式設計", "ES2017"]
author: "JS 達人"
published: true
---

# JavaScript Async/Await 深度解析

異步程式設計是 JavaScript 的核心特性之一。從回調函數到 Promise，再到 Async/Await，讓我們一起探索這個演進過程。

## 異步程式設計的演進

### 1. 回調函數時代

```javascript
// 回調地獄 (Callback Hell)
getData(function(a) {
  getMoreData(a, function(b) {
    getEvenMoreData(b, function(c) {
      // 更多嵌套...
      console.log('最終結果:', c);
    });
  });
});
```

### 2. Promise 的救贖

```javascript
// 使用 Promise 鏈
getData()
  .then(a => getMoreData(a))
  .then(b => getEvenMoreData(b))
  .then(c => {
    console.log('最終結果:', c);
  })
  .catch(error => {
    console.error('錯誤:', error);
  });
```

### 3. Async/Await 的優雅

```javascript
// 使用 async/await
async function processData() {
  try {
    const a = await getData();
    const b = await getMoreData(a);
    const c = await getEvenMoreData(b);
    console.log('最終結果:', c);
  } catch (error) {
    console.error('錯誤:', error);
  }
}
```

## Async/Await 基礎

### 基本語法

```javascript
// 宣告 async 函數
async function fetchUser(id) {
  const response = await fetch(`/api/users/${id}`);
  const user = await response.json();
  return user;
}

// 箭頭函數版本
const fetchUser = async (id) => {
  const response = await fetch(`/api/users/${id}`);
  const user = await response.json();
  return user;
};
```

### 錯誤處理

```javascript
async function safeApiCall() {
  try {
    const data = await fetch('/api/data');
    const result = await data.json();
    return result;
  } catch (error) {
    console.error('API 調用失敗:', error);
    throw new Error('無法獲取資料');
  }
}
```

## 實際應用範例

### 1. 並行執行多個異步操作

```javascript
// 錯誤的方式 - 序列執行
async function slowWay() {
  const user = await fetchUser(1);      // 等待 1 秒
  const posts = await fetchPosts(1);    // 等待 1 秒
  const comments = await fetchComments(1); // 等待 1 秒
  // 總共需要 3 秒
  return { user, posts, comments };
}

// 正確的方式 - 並行執行
async function fastWay() {
  const [user, posts, comments] = await Promise.all([
    fetchUser(1),
    fetchPosts(1),
    fetchComments(1)
  ]);
  // 只需要 1 秒
  return { user, posts, comments };
}
```

### 2. 處理多個 API 調用

```javascript
async function getUserProfile(userId) {
  try {
    // 並行獲取用戶基本資料和設定
    const [userInfo, userSettings] = await Promise.all([
      fetch(`/api/users/${userId}`).then(r => r.json()),
      fetch(`/api/users/${userId}/settings`).then(r => r.json())
    ]);

    // 基於用戶資料獲取額外資訊
    const userPosts = await fetch(`/api/users/${userId}/posts`)
      .then(r => r.json());

    return {
      ...userInfo,
      settings: userSettings,
      posts: userPosts
    };
  } catch (error) {
    throw new Error(`無法載入用戶資料: ${error.message}`);
  }
}
```

### 3. 實作重試機制

```javascript
async function fetchWithRetry(url, maxRetries = 3) {
  for (let i = 0; i < maxRetries; i++) {
    try {
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      return await response.json();
    } catch (error) {
      console.log(`嘗試 ${i + 1} 失敗:`, error.message);
      
      if (i === maxRetries - 1) {
        throw error; // 最後一次嘗試失敗，拋出錯誤
      }
      
      // 等待一段時間後重試
      await new Promise(resolve => setTimeout(resolve, 1000 * (i + 1)));
    }
  }
}
```

### 4. 處理檔案上傳

```javascript
async function uploadFile(file) {
  const formData = new FormData();
  formData.append('file', file);

  try {
    const response = await fetch('/api/upload', {
      method: 'POST',
      body: formData,
      headers: {
        'Authorization': `Bearer ${getToken()}`
      }
    });

    if (!response.ok) {
      throw new Error('上傳失敗');
    }

    const result = await response.json();
    return result;
  } catch (error) {
    console.error('檔案上傳錯誤:', error);
    throw error;
  }
}

// 使用範例
async function handleFileUpload(fileInput) {
  const file = fileInput.files[0];
  if (!file) return;

  try {
    showLoading(true);
    const result = await uploadFile(file);
    console.log('上傳成功:', result);
  } catch (error) {
    showError('檔案上傳失敗，請重試');
  } finally {
    showLoading(false);
  }
}
```

## 進階技巧

### 1. 異步迭代器

```javascript
async function* asyncGenerator() {
  for (let i = 0; i < 5; i++) {
    await new Promise(resolve => setTimeout(resolve, 1000));
    yield i;
  }
}

async function useAsyncGenerator() {
  for await (const value of asyncGenerator()) {
    console.log(value); // 每秒輸出一個數字
  }
}
```

### 2. 條件式異步操作

```javascript
async function conditionalAsync(condition) {
  if (condition) {
    const data = await fetchData();
    return processData(data);
  }
  return getDefaultData();
}
```

### 3. 異步函數的組合

```javascript
const pipe = (...fns) => (value) => fns.reduce(async (acc, fn) => fn(await acc), value);

const processUser = pipe(
  fetchUser,
  enrichUserData,
  validateUser,
  saveUser
);

// 使用
const result = await processUser(userId);
```

## 常見陷阱和最佳實踐

### 1. 忘記使用 await

```javascript
// 錯誤 ❌
async function badExample() {
  const data = fetchData(); // 忘記 await
  console.log(data); // 輸出 Promise 物件
}

// 正確 ✅
async function goodExample() {
  const data = await fetchData();
  console.log(data); // 輸出實際資料
}
```

### 2. 在迴圈中使用 async/await

```javascript
// 序列執行 (較慢)
async function sequential(urls) {
  const results = [];
  for (const url of urls) {
    const data = await fetch(url);
    results.push(data);
  }
  return results;
}

// 並行執行 (較快)
async function parallel(urls) {
  const promises = urls.map(url => fetch(url));
  return await Promise.all(promises);
}
```

### 3. 錯誤處理最佳實踐

```javascript
async function robustFunction() {
  try {
    const data = await riskyOperation();
    return { success: true, data };
  } catch (error) {
    console.error('操作失敗:', error);
    return { success: false, error: error.message };
  }
}
```

## 總結

Async/Await 讓異步程式設計變得更加直觀和易讀：

- **語法簡潔** - 看起來像同步代碼
- **錯誤處理** - 使用熟悉的 try/catch
- **調試友好** - 更好的堆疊追蹤
- **組合性強** - 容易組合和重用

記住，Async/Await 本質上還是 Promise 的語法糖，理解 Promise 的工作原理對於掌握異步程式設計至關重要。

在實際開發中，合理使用並行執行、錯誤處理和重試機制，能讓你的應用程式更加穩定和高效！