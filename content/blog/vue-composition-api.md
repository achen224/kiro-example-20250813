---
title: "Vue 3 Composition API 完整指南"
description: "深入了解 Vue 3 Composition API 的核心概念，學習如何使用 ref、reactive、computed 等功能來建立更靈活的組件。"
date: "2024-01-20"
tags: ["Vue", "JavaScript", "前端開發"]
author: "技術小編"
published: true
---

# Vue 3 Composition API 完整指南

Vue 3 引入了 Composition API，這是一個全新的組件邏輯組織方式，讓我們能夠更好地重用邏輯和組織代碼。

## 什麼是 Composition API？

Composition API 是 Vue 3 中的一個新特性，它提供了一種更靈活的方式來組織組件邏輯。與 Options API 不同，Composition API 允許我們將相關的邏輯組合在一起。

## 核心概念

### 1. ref 和 reactive

```javascript
import { ref, reactive } from 'vue'

export default {
  setup() {
    // 基本類型使用 ref
    const count = ref(0)
    
    // 物件類型使用 reactive
    const state = reactive({
      name: 'Vue 3',
      version: '3.0'
    })
    
    return {
      count,
      state
    }
  }
}
```

### 2. computed 計算屬性

```javascript
import { ref, computed } from 'vue'

export default {
  setup() {
    const firstName = ref('John')
    const lastName = ref('Doe')
    
    const fullName = computed(() => {
      return `${firstName.value} ${lastName.value}`
    })
    
    return {
      firstName,
      lastName,
      fullName
    }
  }
}
```

### 3. watch 監聽器

```javascript
import { ref, watch } from 'vue'

export default {
  setup() {
    const count = ref(0)
    
    watch(count, (newValue, oldValue) => {
      console.log(`count 從 ${oldValue} 變為 ${newValue}`)
    })
    
    return {
      count
    }
  }
}
```

## 優勢

1. **更好的邏輯重用** - 可以將相關邏輯提取到 composable 函數中
2. **更好的 TypeScript 支援** - 類型推斷更準確
3. **更靈活的組織方式** - 不再受限於 Options API 的結構

## 實際應用範例

```javascript
// composables/useCounter.js
import { ref } from 'vue'

export function useCounter(initialValue = 0) {
  const count = ref(initialValue)
  
  const increment = () => {
    count.value++
  }
  
  const decrement = () => {
    count.value--
  }
  
  const reset = () => {
    count.value = initialValue
  }
  
  return {
    count,
    increment,
    decrement,
    reset
  }
}
```

## 總結

Composition API 為 Vue 3 帶來了更強大的組件邏輯組織能力。雖然學習曲線可能稍微陡峭，但它提供的靈活性和重用性使其成為大型應用開發的理想選擇。

記住，Options API 和 Composition API 可以在同一個專案中共存，你可以根據需要選擇最適合的方式。