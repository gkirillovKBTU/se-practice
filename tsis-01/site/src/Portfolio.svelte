<script>
  import { mountPortfolio } from './portfolio.js';

  function voyage(node) {
    return { destroy: mountPortfolio(node) };
  }
</script>

<div class="portfolio" use:voyage></div>
