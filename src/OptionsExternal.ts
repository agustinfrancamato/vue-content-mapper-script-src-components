import { defineComponent } from 'vue'
import Child from './Child.vue'

export default defineComponent({
  components: { Child },
  data() {
    return { open: false }
  },
  methods: {
    toggle(): void {
      this.open = !this.open
    },
  },
})
