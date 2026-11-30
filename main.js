const app = Vue.createApp({
    data() {
        return {
           parkeringspladser:([
  { id: 1, name: 'a', capacity: 40, availableSpaces: 30 },
  { id: 2, name: 'b', capacity: 25, availableSpaces: 25 },
  {
    id: 3,
    name: 'c',
    capacity: 20,
    availableSpaces: 18,
            },
        ])
    }
},
    computed:{
recommendedParking() {
  let best = null
  for (var p of this.parkeringspladser) {
    if (!best || p.availableSpaces / p.capacity > best.availableSpaces / best.capacity) {
      best = p
    }
  }
  return best
        }
    }
})




